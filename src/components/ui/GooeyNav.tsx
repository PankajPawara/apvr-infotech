'use client';

/**
 * Adapted from React Bits GooeyNav (TS-TW):
 * https://reactbits.dev/components/gooey-nav
 *
 * Modifications for APVR-INFOTECH:
 * - Zero new dependencies; preserves WebGL2 SDF metaball flow with smooth CSS pill fallback
 * - Matches APVR Blue design tokens & WCAG AA contrast (no low-contrast muted ink)
 * - Supports activeIndex = -1 (no active pill on secondary/legal routes)
 * - Supports dropdown trigger items (e.g. Services submenu) rendered outside clipped overlay
 * - Defers WebGL2 allocation to desktop viewports (>= 1024px) and honors prefers-reduced-motion
 * - Adds aria-label and data-hydrated hooks for accessibility and automated tests
 */
import {
  useEffect,
  useLayoutEffect,
  useRef,
  type CSSProperties,
  type MouseEvent,
  type ReactNode,
} from 'react';

const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

type Size = 'sm' | 'md' | 'lg';
type Rgba = number[];

export interface GooeyNavItem {
  id: string;
  label: string;
  href: string;
  icon?: ReactNode;
  isButton?: boolean;
  expanded?: boolean;
  controlsId?: string;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  onItemClick?: (event: MouseEvent<HTMLElement>) => void;
  renderAdornment?: () => ReactNode;
  renderPortal?: () => ReactNode;
}

interface GooeyNavProps {
  items: GooeyNavItem[];
  activeIndex: number;
  ariaLabel: string;
  hydrated?: boolean;
  color?: string;
  activeTextColor?: string;
  colors?: string[];
  hoverColor?: string;
  inkColor?: string;
  mutedColor?: string;
  size?: Size;
  animationTime?: number;
  particleCount?: number;
  timeVariance?: number;
  spread?: number;
  gooeyness?: number;
  wobble?: number;
  hoverEffect?: boolean;
  className?: string;
  style?: CSSProperties;
}

interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

interface PillState {
  mass: number;
  scale: number;
  velocity: number;
  outgoing: number;
}

interface Drop {
  x: number;
  y: number;
  vx: number;
  vy: number;
  mass: number;
  size: number;
  given: number;
  source: number;
  index: number;
  leave: number;
  emerged: number;
  absorbed: number;
  state: 'waiting' | 'flying' | 'absorbing';
  tint: Rgba | null;
  start?: number;
  duration?: number;
  path?: number[];
}

interface Box {
  cx: number;
  cy: number;
  hw: number;
  hh: number;
}

interface Blob {
  x: number;
  y: number;
  r: number;
  tx: number;
  ty: number;
  tint: Rgba | null;
}

interface Pipeline {
  program: WebGLProgram;
  uniforms: Record<string, WebGLUniformLocation | null>;
  buffer: WebGLBuffer;
  position: number;
}

const SIZES: Record<Size, Record<string, string>> = {
  sm: { '--gn-gap': '2px', '--gn-font': '13px', '--gn-x': '12px', '--gn-y': '7px' },
  md: { '--gn-gap': '4px', '--gn-font': '14px', '--gn-x': '15px', '--gn-y': '8px' },
  lg: { '--gn-gap': '6px', '--gn-font': '15px', '--gn-x': '18px', '--gn-y': '10px' },
};

const ROOT = 'relative inline-flex max-w-full text-[length:var(--gn-font)] leading-[1.2]';
const LIST_BASE = 'm-0 flex list-none items-center gap-[var(--gn-gap)] p-0';
const LIST = `relative ${LIST_BASE}`;
const OVERLAY = `${LIST_BASE} pointer-events-none invisible absolute inset-0 text-[var(--gn-active-ink)] [clip-path:inset(100%)]`;
const LINK_BASE =
  'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border-none bg-transparent px-[var(--gn-x)] py-[var(--gn-y)] [font-family:inherit] [font-size:inherit] [line-height:inherit] font-medium no-underline';
const LINK = `${LINK_BASE} cursor-pointer text-[var(--gn-muted)] transition-colors duration-200 [-webkit-tap-highlight-color:transparent] group-data-[active]:font-semibold group-data-[active]:text-[var(--gn-active-ink)] hover:text-[var(--gn-ink)] group-data-[active]:hover:text-[var(--gn-active-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gn-pill)]`;
const GHOST = `${LINK_BASE} font-semibold text-inherit`;
const ICON = 'inline-flex flex-none [&_svg]:h-[1.05em] [&_svg]:w-[1.05em]';

const MAX_DROPS = 24;
const MAX_PILLS = 4;
const MARGIN = 44;

const VERTEX = `#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;

const FRAGMENT = `#version 300 es
precision highp float;

uniform vec2 uSize;
uniform float uRatio;
uniform vec4 uPills[${MAX_PILLS}];
uniform vec4 uHover;
uniform vec4 uDrops[${MAX_DROPS}];
uniform vec2 uTails[${MAX_DROPS}];
uniform vec3 uTints[${MAX_DROPS}];
uniform int uCount;
uniform float uSmooth;
uniform vec3 uPill;
uniform vec4 uHoverColor;
uniform float uShadow;

out vec4 outColor;

float sdPill(vec2 p, vec4 box) {
  vec2 extent = max(box.zw, vec2(0.0));
  float r = min(extent.x, extent.y);
  vec2 q = abs(p - box.xy) - extent + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

float sdCapsule(vec2 p, vec2 a, vec2 b, float r) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 0.0001), 0.0, 1.0);
  return length(pa - ba * h) - r;
}

vec4 blend(vec4 a, vec4 b, float k) {
  float h = clamp(0.5 + 0.5 * (b.w - a.w) / k, 0.0, 1.0);
  return vec4(mix(b.rgb, a.rgb, h), mix(b.w, a.w, h) - k * h * (1.0 - h));
}

vec4 field(vec2 p) {
  vec4 shape = vec4(uPill, 1e5);
  for (int i = 0; i < ${MAX_PILLS}; i++) {
    vec4 pill = uPills[i];
    if (pill.z <= 0.0) continue;
    shape = blend(shape, vec4(uPill, sdPill(p, pill)), uSmooth);
  }
  for (int i = 0; i < ${MAX_DROPS}; i++) {
    if (i >= uCount) break;
    vec4 drop = uDrops[i];
    if (drop.z <= 0.0) continue;
    float d = sdCapsule(p, drop.xy, drop.xy - uTails[i], drop.z);
    if (d > shape.w + uSmooth) continue;
    shape = blend(shape, vec4(uTints[i], d), uSmooth);
  }
  return shape;
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uSize.y * uRatio - gl_FragCoord.y) / uRatio;
  vec4 shape = field(p);
  float d = shape.w;
  float aa = max(fwidth(d), 0.35);
  float body = clamp(0.5 - d / aa, 0.0, 1.0);

  vec2 grad = vec2(dFdx(d), -dFdy(d));
  vec2 n = length(grad) > 0.0001 ? normalize(grad) : vec2(0.0, 1.0);
  float rim = (1.0 - smoothstep(0.0, 1.6, -d)) * max(0.0, -n.y) * 0.24;
  vec3 fill = mix(shape.rgb, vec3(1.0), rim) * (1.0 - 0.05 * max(0.0, n.y) * (1.0 - smoothstep(0.0, 6.0, -d)));

  float lifted = field(p - vec2(0.0, 2.5)).w;
  float shadow = (1.0 - smoothstep(-2.0, 8.0, lifted)) * uShadow * (1.0 - body);

  float hover = clamp(0.5 - sdPill(p, uHover) / aa, 0.0, 1.0) * uHoverColor.a;

  vec4 color = vec4(0.0, 0.0, 0.0, shadow);
  color = vec4(uHoverColor.rgb * hover, hover) + color * (1.0 - hover);
  color = vec4(fill * body, body) + color * (1.0 - body);
  outColor = color;
}
`;

const parseColor = (value: string): Rgba => {
  const match = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(value).trim());
  if (match) {
    const hex = match[1].length === 3 ? match[1].replace(/./g, (d) => d + d) : match[1];
    return [0, 2, 4].map((idx) => parseInt(hex.slice(idx, idx + 2), 16) / 255).concat(1);
  }
  const rgba = /rgba?\(([^)]+)\)/i.exec(String(value));
  if (rgba) {
    const parts = rgba[1].split(',').map((part) => parseFloat(part));
    return [parts[0] / 255, parts[1] / 255, parts[2] / 255, parts[3] ?? 1];
  }
  return [37 / 255, 99 / 255, 235 / 255, 1];
};

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

const travelEase = (t: number) => {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2;
};

const bezier = (a: number, b: number, c: number, d: number, t: number) => {
  const u = 1 - t;
  return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d;
};

const compileShader = (gl: WebGL2RenderingContext, type: number, source: string) => {
  const shader = gl.createShader(type) as WebGLShader;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return shader;
};

const UNIFORMS = [
  'uSize',
  'uRatio',
  'uPills',
  'uHover',
  'uDrops',
  'uTails',
  'uTints',
  'uCount',
  'uSmooth',
  'uPill',
  'uHoverColor',
  'uShadow',
];

const buildPipeline = (gl: WebGL2RenderingContext): Pipeline | null => {
  const program = gl.createProgram() as WebGLProgram;
  gl.attachShader(program, compileShader(gl, gl.VERTEX_SHADER, VERTEX));
  gl.attachShader(program, compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  const uniforms = Object.fromEntries(
    UNIFORMS.map((name) => [name, gl.getUniformLocation(program, name)])
  );
  const buffer = gl.createBuffer() as WebGLBuffer;
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  return { program, uniforms, buffer, position: gl.getAttribLocation(program, 'aPosition') };
};

export default function GooeyNav({
  items,
  activeIndex,
  ariaLabel,
  hydrated = false,
  color = '#2563EB',
  activeTextColor = '#FFFFFF',
  colors = ['#2563EB', '#3B82F6', '#38BDF8'],
  hoverColor = 'rgba(37, 99, 235, 0.10)',
  inkColor = '#0B1F3A',
  mutedColor = '#1E293B',
  size = 'md',
  animationTime = 520,
  particleCount = 9,
  timeVariance = 180,
  spread = 28,
  gooeyness = 0.44,
  wobble = 0.28,
  hoverEffect = true,
  className = '',
  style,
}: GooeyNavProps) {
  const current = activeIndex >= 0 && activeIndex < items.length ? activeIndex : -1;

  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const overlayRef = useRef<HTMLUListElement>(null);
  const fallbackRef = useRef<HTMLSpanElement>(null);
  const engineRef = useRef<{ go: (index: number) => void; refresh: () => void } | null>(null);
  const indexRef = useRef(current);
  indexRef.current = current;

  const settings = {
    animationTime,
    particleCount,
    timeVariance,
    spread,
    gooeyness,
    wobble,
    hoverEffect,
    pillRgb: parseColor(color),
    tints: colors.map(parseColor),
    hoverRgb: parseColor(hoverColor),
    shadow: 0.18,
  };
  const settingsRef = useRef(settings);
  settingsRef.current = settings;

  useIsomorphicLayoutEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const list = listRef.current;
    const overlay = overlayRef.current;
    const fallback = fallbackRef.current;
    if (!stage || !canvas || !list || !overlay || !fallback) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
    const gl =
      isDesktop && !reduced
        ? canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false })
        : null;
    const pipeline = gl ? buildPipeline(gl) : null;
    const navEl = stage.closest('nav');
    if (navEl) {
      navEl.dataset.engine = pipeline ? 'canvas' : 'css';
    }

    fallback.style.display = pipeline ? 'none' : 'block';
    canvas.style.display = pipeline ? 'block' : 'none';

    const view = { width: 0, height: 0 };
    let rects: Rect[] = [];
    let target = -1;
    const pills = new Map<number, PillState>();
    const drops: Drop[] = [];
    const hover = { x: 0, y: 0, w: 0, h: 0, alpha: 0, index: -1 };
    const pillData = new Float32Array(MAX_PILLS * 4);
    const dropData = new Float32Array(MAX_DROPS * 4);
    const tailData = new Float32Array(MAX_DROPS * 2);
    const tintData = new Float32Array(MAX_DROPS * 3);
    let raf = 0;
    let last = 0;
    let disposed = false;

    const measure = () => {
      const box = stage.getBoundingClientRect();
      if (box.width === 0 || box.height === 0) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      view.width = box.width;
      view.height = box.height;
      const outerWidth = box.width + MARGIN * 2;
      const outerHeight = box.height + MARGIN * 2;
      Object.assign(canvas.style, {
        left: `${-MARGIN}px`,
        top: `${-MARGIN}px`,
        width: `${outerWidth}px`,
        height: `${outerHeight}px`,
      });
      const width = Math.max(1, Math.round(outerWidth * ratio));
      const height = Math.max(1, Math.round(outerHeight * ratio));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      rects = Array.from(list.children).map((item) => {
        const trigger = (item.firstElementChild as HTMLElement | null) ?? item;
        const rect = trigger.getBoundingClientRect();
        return { x: rect.left - box.left, y: rect.top - box.top, w: rect.width, h: rect.height };
      });
    };

    const trace = (boxes: Box[], blobs: Blob[], smooth: number) => {
      const field = (x: number, y: number) => {
        let d = 1e5;
        const merge = (value: number) => {
          const h = clamp01(0.5 + (0.5 * (value - d)) / smooth);
          d = value + (d - value) * h - smooth * h * (1 - h);
        };
        for (const box of boxes) {
          const r = Math.min(box.hw, box.hh);
          const qx = Math.abs(x - box.cx) - box.hw + r;
          const qy = Math.abs(y - box.cy) - box.hh + r;
          merge(Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r);
        }
        for (const blob of blobs) {
          const px = x - blob.x;
          const py = y - blob.y;
          const bx = -blob.tx;
          const by = -blob.ty;
          const span = bx * bx + by * by;
          const h = span > 0.0001 ? clamp01((px * bx + py * by) / span) : 0;
          const value = Math.hypot(px - bx * h, py - by * h) - blob.r;
          if (value > d + smooth) continue;
          merge(value);
        }
        return d;
      };
      const step = 2;
      const parts: string[] = [];
      for (let y = 0; y < view.height; y += 1) {
        const cy = y + 0.5;
        let previous = field(0, cy);
        let start: number | null = previous < 0 ? 0 : null;
        for (let x = step; x <= view.width + step; x += step) {
          const value = field(Math.min(x, view.width), cy);
          if (previous < 0 !== value < 0) {
            const cross = x - step + (step * previous) / (previous - value);
            if (value < 0) start = cross;
            else if (start !== null) {
              parts.push(`M${start.toFixed(1)},${y}H${cross.toFixed(1)}V${y + 1}H${start.toFixed(1)}Z`);
              start = null;
            }
          }
          previous = value;
        }
        if (start !== null) parts.push(`M${start.toFixed(1)},${y}H${view.width}V${y + 1}H${start.toFixed(1)}Z`);
      }
      return parts.join('');
    };

    const pill = (index: number): PillState => {
      if (!pills.has(index)) pills.set(index, { mass: 0, scale: 0, velocity: 0, outgoing: 0 });
      return pills.get(index) as PillState;
    };

    const shape = (index: number, amount: number): Rect | null => {
      const rect = rects[index];
      if (!rect || amount <= 0.002) return null;
      const h = rect.h * Math.min(1.06, 0.48 + 0.52 * Math.sqrt(Math.max(0, amount)));
      const w = Math.max(h, rect.w * Math.max(0, amount) ** 0.78);
      return { x: rect.x + rect.w / 2 - w / 2, y: rect.y + rect.h / 2 - h / 2, w, h };
    };

    const plan = (drop: Drop, index: number, now: number, fresh: boolean) => {
      const s = settingsRef.current;
      const rect = rects[index];
      if (!rect) return;
      const reach = Math.max(0, s.spread);
      const ex = rect.x + rect.w / 2 + (Math.random() - 0.5) * rect.w * 0.4;
      const ey = rect.y + rect.h / 2 + (Math.random() - 0.5) * rect.h * 0.18;
      const base = Math.max(0.18, s.animationTime / 1000);
      const variance = (Math.random() - 0.5) * (Math.max(0, s.timeVariance) / 1000);
      const duration = Math.max(0.18, base * (0.68 + Math.random() * 0.28) + variance * 0.5);
      const out = Math.random() * Math.PI * 2;
      const into = Math.random() * Math.PI * 2;
      const burst = reach * (0.6 + Math.random() * 0.5);
      const swing = reach * (0.45 + Math.random() * 0.45);
      const carry = Math.min(duration / 3, 0.1);
      drop.index = index;
      drop.start = now;
      drop.duration = duration;
      drop.path = [
        drop.x,
        drop.y,
        fresh ? drop.x + Math.cos(out) * burst * 1.4 : drop.x + drop.vx * carry,
        fresh ? drop.y + Math.sin(out) * burst * 1.4 : drop.y + drop.vy * carry,
        ex + Math.cos(into) * swing * 1.25,
        ey + Math.sin(into) * swing * 1.25,
        ex,
        ey,
      ];
    };

    const emit = (from: number, to: number, now: number) => {
      const s = settingsRef.current;
      const source = pills.get(from);
      const rect = rects[from];
      if (!source || !rect || !rects[to]) return;
      const available = source.mass - source.outgoing;
      if (available <= 0.002) return;
      const room = MAX_DROPS - drops.length;
      const count = Math.min(room, Math.max(1, Math.round(Math.max(1, s.particleCount) * available)));
      if (count <= 0) return;
      const windowMs = Math.max(0.15, s.animationTime / 1000) * 0.14;
      for (let i = 0; i < count; i++) {
        const mass = available / count;
        source.outgoing += mass;
        drops.push({
          x: rect.x + rect.w / 2 + (Math.random() - 0.5) * rect.w * 0.52,
          y: rect.y + rect.h / 2 + (Math.random() - 0.5) * rect.h * 0.25,
          vx: 0,
          vy: 0,
          mass,
          size: 0.78 + Math.random() * 0.34,
          given: 0,
          source: from,
          index: to,
          leave: now + Math.random() * windowMs * 1000,
          emerged: 0,
          absorbed: 0,
          state: 'waiting',
          tint: s.tints.length ? s.tints[Math.floor(Math.random() * s.tints.length)] : null,
        });
      }
    };

    const render = () => {
      const s = settingsRef.current;
      const height = rects[target]?.h ?? rects[0]?.h ?? 36;
      const smooth = height * (0.18 + 0.48 * clamp01(s.gooeyness));
      const boxes: Box[] = [];
      const blobs: Blob[] = [];
      for (const [idx, state] of pills) {
        const box = shape(idx, state.scale);
        if (box) boxes.push({ cx: box.x + box.w / 2, cy: box.y + box.h / 2, hw: box.w / 2, hh: box.h / 2 });
      }
      for (const drop of drops) {
        if (drop.state === 'waiting') continue;
        const radius = 0.22 * height * drop.size * Math.min(drop.emerged, 1 - drop.absorbed);
        if (radius <= 0.05) continue;
        const speed = Math.hypot(drop.vx, drop.vy);
        const length = Math.min(radius * 1.05, speed * 0.016);
        blobs.push({
          x: drop.x,
          y: drop.y,
          r: radius,
          tx: speed > 0.01 ? (drop.vx / speed) * length : 0,
          ty: speed > 0.01 ? (drop.vy / speed) * length : 0,
          tint: drop.tint,
        });
      }

      if (target < 0 || !pipeline) {
        overlay.style.clipPath = 'inset(100%)';
        overlay.style.visibility = 'hidden';
      } else if (boxes.length === 1 && !blobs.length) {
        // When settled, underlying active item already renders crisp active ink; avoid double-text fringe
        overlay.style.clipPath = 'inset(100%)';
        overlay.style.visibility = 'hidden';
      } else {
        overlay.style.clipPath = `path('${trace(boxes, blobs, smooth) || 'M0,0Z'}')`;
        overlay.style.visibility = 'visible';
      }

      if (!pipeline || !gl) {
        const box = target >= 0 ? shape(target, 1) : null;
        if (box) {
          fallback.style.transform = `translate(${box.x.toFixed(2)}px, ${box.y.toFixed(2)}px)`;
          fallback.style.width = `${box.w.toFixed(2)}px`;
          fallback.style.height = `${box.h.toFixed(2)}px`;
          fallback.style.opacity = '1';
        } else {
          fallback.style.opacity = '0';
        }
        return;
      }

      let slot = 0;
      for (const box of boxes) {
        if (slot >= MAX_PILLS) break;
        pillData[slot * 4] = box.cx + MARGIN;
        pillData[slot * 4 + 1] = box.cy + MARGIN;
        pillData[slot * 4 + 2] = box.hw;
        pillData[slot * 4 + 3] = box.hh;
        slot += 1;
      }
      pillData.fill(0, slot * 4);

      let count = 0;
      for (const blob of blobs) {
        if (count >= MAX_DROPS) break;
        dropData[count * 4] = blob.x + MARGIN;
        dropData[count * 4 + 1] = blob.y + MARGIN;
        dropData[count * 4 + 2] = blob.r;
        dropData[count * 4 + 3] = 0;
        tailData[count * 2] = blob.tx;
        tailData[count * 2 + 1] = blob.ty;
        const tint = blob.tint || s.pillRgb;
        tintData[count * 3] = tint[0];
        tintData[count * 3 + 1] = tint[1];
        tintData[count * 3 + 2] = tint[2];
        count += 1;
      }

      const { program, uniforms, buffer, position } = pipeline;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.enableVertexAttribArray(position);
      gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
      gl.uniform2f(uniforms.uSize, view.width + MARGIN * 2, view.height + MARGIN * 2);
      gl.uniform1f(uniforms.uRatio, canvas.width / Math.max(1, view.width + MARGIN * 2));
      gl.uniform4fv(uniforms.uPills, pillData);
      gl.uniform4f(uniforms.uHover, hover.x + MARGIN, hover.y + MARGIN, hover.w / 2, hover.h / 2);
      gl.uniform4fv(uniforms.uDrops, dropData);
      gl.uniform2fv(uniforms.uTails, tailData);
      gl.uniform3fv(uniforms.uTints, tintData);
      gl.uniform1i(uniforms.uCount, count);
      gl.uniform1f(uniforms.uSmooth, smooth);
      gl.uniform3f(uniforms.uPill, s.pillRgb[0], s.pillRgb[1], s.pillRgb[2]);
      gl.uniform4f(
        uniforms.uHoverColor,
        s.hoverRgb[0],
        s.hoverRgb[1],
        s.hoverRgb[2],
        s.hoverRgb[3] * hover.alpha
      );
      gl.uniform1f(uniforms.uShadow, s.shadow);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    const tick = (now: number) => {
      raf = 0;
      const s = settingsRef.current;
      const dt = Math.min(0.05, (now - last) / 1000 || 0);
      last = now;
      const emergeTime = 0.09;
      const absorbTime = 0.12;

      for (let i = drops.length - 1; i >= 0; i--) {
        const drop = drops[i];
        if (drop.state === 'waiting') {
          if (now < drop.leave) continue;
          drop.state = 'flying';
          plan(drop, drop.index, now, true);
        }
        if (drop.state === 'flying') {
          drop.emerged = Math.min(1, drop.emerged + dt / emergeTime);
          const source = pills.get(drop.source);
          if (source && drop.given < drop.mass) {
            const step = Math.min(drop.mass * (dt / emergeTime), drop.mass - drop.given);
            source.mass = Math.max(0, source.mass - step);
            source.outgoing = Math.max(0, source.outgoing - step);
            drop.given += step;
          }
          const t = clamp01((now - (drop.start ?? now)) / 1000 / (drop.duration ?? 1));
          const eased = travelEase(t);
          const [x0, y0, x1, y1, x2, y2, x3, y3] = drop.path ?? [
            drop.x,
            drop.y,
            drop.x,
            drop.y,
            drop.x,
            drop.y,
            drop.x,
            drop.y,
          ];
          const x = bezier(x0, x1, x2, x3, eased);
          const y = bezier(y0, y1, y2, y3, eased);
          if (dt > 0) {
            drop.vx = (x - drop.x) / dt;
            drop.vy = (y - drop.y) / dt;
          }
          drop.x = x;
          drop.y = y;
          if (t >= 1) drop.state = 'absorbing';
        }
        if (drop.state === 'absorbing') {
          const step = Math.min(1 - drop.absorbed, dt / absorbTime);
          drop.absorbed += step;
          drop.vx *= 0.8;
          drop.vy *= 0.8;
          const host = pill(drop.index);
          host.mass = Math.min(1, host.mass + drop.mass * step);
          if (drop.absorbed >= 1) drops.splice(i, 1);
        }
      }

      const zeta = reduced ? 1 : 1 - 0.65 * clamp01(s.wobble);
      const omega = 24;
      const steps = Math.max(1, Math.ceil(dt / (1 / 240)));
      const h = dt / steps;
      for (const [idx, state] of pills) {
        for (let n = 0; n < steps; n++) {
          state.velocity +=
            (omega * omega * (state.mass - state.scale) - 2 * zeta * omega * state.velocity) * h;
          state.scale += state.velocity * h;
        }
        if (idx !== target && state.mass <= 0.002 && state.outgoing <= 0.002 && Math.abs(state.scale) < 0.004) {
          pills.delete(idx);
        }
      }

      if (hover.index >= 0 && rects[hover.index]) {
        const rect = rects[hover.index];
        const k = 1 - Math.exp(-dt / 0.06);
        hover.x += (rect.x + rect.w / 2 - hover.x) * k;
        hover.y += (rect.y + rect.h / 2 - hover.y) * k;
        hover.w += (rect.w - hover.w) * k;
        hover.h += (rect.h - hover.h) * k;
      }
      const hoverGoal = s.hoverEffect && hover.index >= 0 && hover.index !== target ? 1 : 0;
      hover.alpha += (hoverGoal - hover.alpha) * (1 - Math.exp(-dt / 0.08));

      render();

      const host = target >= 0 ? pills.get(target) : undefined;
      const resting =
        drops.length === 0 &&
        ((target < 0 && pills.size === 0) ||
          (pills.size === 1 &&
            host &&
            Math.abs(host.mass - host.scale) < 0.0008 &&
            Math.abs(host.velocity) < 0.004));
      const hoverRect = rects[hover.index];
      const hovering =
        Math.abs(hoverGoal - hover.alpha) > 0.003 ||
        Boolean(
          hoverRect &&
            Math.abs(hoverRect.x + hoverRect.w / 2 - hover.x) + Math.abs(hoverRect.w - hover.w) > 0.1
        );

      if (!resting || hovering) {
        raf = requestAnimationFrame(tick);
      } else {
        if (host) {
          host.mass = 1;
          host.scale = 1;
          host.velocity = 0;
        }
        hover.alpha = hoverGoal;
        render();
      }
    };

    const wake = () => {
      if (raf || disposed) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };

    const settle = (index: number) => {
      pills.clear();
      drops.length = 0;
      target = index;
      if (index >= 0 && rects[index]) {
        const state = pill(index);
        state.mass = 1;
        state.scale = 1;
        state.velocity = 0;
      }
      render();
    };

    const go = (index: number, animate: boolean) => {
      if (index === target) return;
      if (index < 0 || target < 0 || !rects[index] || !animate || reduced || !pipeline) {
        settle(index);
        return;
      }
      const now = performance.now();
      target = index;
      pill(index);
      for (const drop of drops) {
        drop.index = index;
        if (drop.state === 'flying') plan(drop, index, now, false);
        if (drop.state === 'absorbing') {
          drop.state = 'flying';
          drop.mass *= 1 - drop.absorbed;
          drop.absorbed = 0;
          plan(drop, index, now, false);
        }
      }
      for (const from of [...pills.keys()]) {
        if (from !== index) emit(from, index, now);
      }
      wake();
    };

    const onOver = (event: PointerEvent) => {
      if (!pipeline) return;
      const item = (event.target as Element).closest<HTMLElement>('[data-gooey-index]');
      if (!item || !list.contains(item)) return;
      const idx = Number(item.dataset.gooeyIndex);
      const rect = rects[idx];
      if (!rect) return;
      if (hover.alpha < 0.01) {
        hover.x = rect.x + rect.w / 2;
        hover.y = rect.y + rect.h / 2;
        hover.w = rect.w;
        hover.h = rect.h;
      }
      hover.index = idx;
      wake();
    };

    const onLeave = () => {
      if (!pipeline) return;
      hover.index = -1;
      wake();
    };

    const resizeObserver = new ResizeObserver(() => {
      measure();
      if (!drops.length) settle(indexRef.current);
      else render();
    });
    resizeObserver.observe(stage);
    resizeObserver.observe(list);

    list.addEventListener('pointerover', onOver);
    list.addEventListener('pointerleave', onLeave);

    measure();
    settle(indexRef.current);
    document.fonts?.ready.then(() => {
      if (disposed) return;
      measure();
      if (!drops.length) settle(target);
    });

    engineRef.current = {
      go: (idx) => go(idx, true),
      refresh: () => {
        render();
        if (pipeline) wake();
      },
    };

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      list.removeEventListener('pointerover', onOver);
      list.removeEventListener('pointerleave', onLeave);
      if (gl && pipeline) {
        gl.deleteBuffer(pipeline.buffer);
        gl.deleteProgram(pipeline.program);
      }
      engineRef.current = null;
    };
  }, [items.length]);

  useEffect(() => {
    engineRef.current?.go(current);
  }, [current]);

  useEffect(() => {
    engineRef.current?.refresh();
  }, [color, hoverColor, gooeyness, size]);

  const renderLabels = (interactive: boolean) =>
    items.map((item, idx) => {
      const content = (
        <>
          {item.icon && <span className={ICON}>{item.icon}</span>}
          <span>{item.label}</span>
          {item.renderAdornment?.()}
        </>
      );

      if (!interactive) {
        return (
          <li key={item.id} className="flex items-center">
            <span className={GHOST}>{content}</span>
          </li>
        );
      }

      const active = idx === current;
      const sharedClass = `${LINK} gooey-nav-trigger`;

      return (
        <li
          key={item.id}
          className="group relative flex items-center"
          data-gooey-index={idx}
          data-active={active ? '' : undefined}
          onMouseEnter={item.onMouseEnter}
          onMouseLeave={item.onMouseLeave}
        >
          {item.isButton ? (
            <button
              type="button"
              className={sharedClass}
              aria-expanded={item.expanded}
              aria-controls={item.controlsId}
              aria-current={active ? 'page' : undefined}
              onClick={item.onItemClick}
            >
              {content}
            </button>
          ) : (
            <a
              href={item.href}
              className={sharedClass}
              aria-current={active ? 'page' : undefined}
              onClick={item.onItemClick}
            >
              {content}
            </a>
          )}
          {item.renderPortal?.()}
        </li>
      );
    });

  return (
    <nav
      aria-label={ariaLabel}
      data-hydrated={hydrated ? 'true' : 'false'}
      data-engine="ssr"
      className={`gooey-nav-root ${ROOT} ${className}`.trim()}
      style={
        {
          ...(SIZES[size] ?? SIZES.md),
          '--gn-pill': color,
          '--gn-active-ink': activeTextColor,
          ...style,
        } as CSSProperties
      }
    >
      <div ref={stageRef} className="relative max-w-full">
        <canvas
          ref={canvasRef}
          className="pointer-events-none absolute left-0 top-0"
          aria-hidden="true"
        />
        <span
          ref={fallbackRef}
          className="gooey-fallback-pill pointer-events-none absolute left-0 top-0 hidden rounded-full bg-[var(--gn-pill)] opacity-0"
          aria-hidden="true"
        />
        <ul ref={listRef} className={LIST}>
          {renderLabels(true)}
        </ul>
        <ul ref={overlayRef} className={OVERLAY} aria-hidden="true">
          {renderLabels(false)}
        </ul>
      </div>
    </nav>
  );
}
