import { useEffect, useRef } from 'react';

interface GhostFibersProps {
  /** Primary fiber glow RGB normalized or hex — matched to APVR cyan/light blue */
  className?: string;
}

const VERT_SRC = `
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

/**
 * Ghost Fibers inspired recursive ribbon field shader (zero external dependencies):
 * - Deep APVR Navy (#07152B) backdrop
 * - Luminous folding cyan (#38BDF8) & light blue (#7DD3FC / #60A5FA) recursive fiber bands
 * - Soft radial twist + atmospheric depth-of-field glow
 * - Pauses automatically when offscreen or under prefers-reduced-motion.
 */
const FRAG_SRC = `
precision mediump float;
uniform vec2 u_res;
uniform float u_time;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

mat2 rot(float a) {
  float c = cos(a), s = sin(a);
  return mat2(c, -s, s, c);
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / min(u_res.x, u_res.y);
  float t = u_time * 0.22;

  // Base APVR deep navy
  vec3 bg = vec3(0.027, 0.082, 0.169); // #07152B
  vec3 col = bg;

  // Cyan / light-blue palette
  vec3 cDeepBlue = vec3(0.098, 0.286, 0.682);  // #1949AE
  vec3 cBlue     = vec3(0.235, 0.447, 0.988);  // #3C72FC
  vec3 cCyan     = vec3(0.220, 0.741, 0.973);  // #38BDF8
  vec3 cIce      = vec3(0.490, 0.827, 0.988);  // #7DD3FC

  vec2 p = uv * 1.15;
  p *= rot(-0.18);

  // Accumulate layered recursive twisting fiber bands
  float accum = 0.0;
  float glowAccum = 0.0;
  vec3 fiberColor = vec3(0.0);

  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    vec2 q = p;

    // Gentle radial twist & recursive fold
    float dist = length(q + vec2(-0.18, 0.05));
    q *= rot(0.32 * sin(t * 0.55 + fi * 0.9) + dist * (0.28 + fi * 0.045));
    q.x += 0.28 * sin(q.y * (1.8 + fi * 0.35) + t + fi * 1.3);
    q.y += 0.22 * cos(q.x * (1.4 + fi * 0.25) - t * 0.85 + fi * 0.7);

    // Fine recursive ribbon band
    float wave = q.y + 0.36 * sin(q.x * 2.1 + fi * 1.7 + t * 0.65);
    float bandWidth = 0.018 + 0.012 * fi;
    float fiber = exp(-abs(wave) / bandWidth);
    float fineCore = exp(-abs(wave) / (bandWidth * 0.28));

    // Soft depth-of-field atmospheric glow around outer fibers
    float dof = exp(-abs(wave) / (0.14 + 0.04 * fi));

    float weight = 0.38 - fi * 0.045;
    vec3 tint = mix(cDeepBlue, cCyan, smoothstep(0.0, 1.0, fi / 5.0));
    tint = mix(tint, cIce, fineCore * 0.55);

    fiberColor += tint * (fiber * weight + fineCore * 0.16);
    glowAccum += dof * (0.045 - fi * 0.004);
    accum += fiber * weight;
  }

  // Soft extra diagonal fine fiber strands on right/center for depth
  for (int j = 0; j < 3; j++) {
    float fj = float(j);
    vec2 r = p * rot(0.45 + fj * 0.12);
    float strand = r.y + 0.42 * sin(r.x * 3.0 - t * 0.5 + fj * 2.2) - (0.35 - fj * 0.32);
    float core = exp(-abs(strand) / 0.009);
    float halo = exp(-abs(strand) / 0.065);
    fiberColor += mix(cBlue, cIce, 0.72) * (core * 0.22 + halo * 0.07);
  }

  // Combine with atmospheric glow
  col += fiberColor * 0.92;
  col += mix(cBlue, cCyan, 0.6) * glowAccum * 0.85;

  // Keep subtle film grain low & clean
  float grain = (hash(gl_FragCoord.xy + fract(u_time)) - 0.5) * 0.014;
  col += grain;

  // Restrained left-side darkening so white Hero H1/body maintain strong WCAG contrast
  float leftMask = smoothstep(0.0, 0.62, gl_FragCoord.x / max(u_res.x, 1.0));
  col = mix(mix(bg, col, 0.62), col, leftMask);

  // Soft edge vignette top & bottom into navy
  float vy = smoothstep(0.0, 0.22, gl_FragCoord.y / max(u_res.y, 1.0)) *
             smoothstep(1.0, 0.78, gl_FragCoord.y / max(u_res.y, 1.0));
  col = mix(bg, col, 0.45 + 0.55 * vy);

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

function compileShader(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export default function GhostFibers({ className = '' }: GhostFibersProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      powerPreference: 'low-power',
      preserveDrawingBuffer: false,
    });
    if (!gl) return;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }

    gl.useProgram(program);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(program, 'a_pos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, 'u_res');
    const uTime = gl.getUniformLocation(program, 'u_time');

    const resize = () => {
      const host = canvas.closest('section') ?? canvas.parentElement ?? document.documentElement;
      const rect = host.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.floor(rect.width * dpr));
      const h = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };

    const renderFrame = (timeSec: number) => {
      resize();
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, timeSec);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      const onReducedResize = () => renderFrame(2.4);
      renderFrame(2.4);
      window.addEventListener('resize', onReducedResize, { passive: true });
      return () => {
        window.removeEventListener('resize', onReducedResize);
        gl.deleteProgram(program);
        gl.deleteShader(vs);
        gl.deleteShader(fs);
        if (buf) gl.deleteBuffer(buf);
      };
    }

    let rafId: number | null = null;
    let isVisible = true;
    const start = performance.now();

    const tick = (now: number) => {
      if (!isVisible) {
        rafId = null;
        return;
      }
      renderFrame((now - start) / 1000);
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (rafId === null && isVisible) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((e) => e.isIntersecting);
        if (isVisible) {
          startLoop();
        } else if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      },
      { threshold: 0 }
    );
    const observeTarget = canvas.closest('section') ?? canvas;
    observer.observe(observeTarget);
    window.addEventListener('resize', resize, { passive: true });

    startLoop();

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', resize);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      if (buf) gl.deleteBuffer(buf);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
