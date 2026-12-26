import { MotionConfig, motion } from 'motion/react';
import {
  HiOutlineArrowTrendingUp,
  HiOutlineChatBubbleLeftRight,
  HiOutlineCircleStack,
  HiOutlineCloud,
  HiOutlineCpuChip,
  HiOutlineGlobeAlt,
  HiOutlineMap,
  HiOutlineShieldCheck,
  HiOutlineSquares2X2,
  HiOutlineUserCircle,
} from 'react-icons/hi2';
import { whyApvrData, type WhyApvrItem } from '../../data/home';

const iconMap: Record<WhyApvrItem['icon'], typeof HiOutlineMap> = {
  compass: HiOutlineMap,
  'user-check': HiOutlineUserCircle,
  network: HiOutlineSquares2X2,
  'message-square': HiOutlineChatBubbleLeftRight,
  'shield-check': HiOutlineShieldCheck,
  'trending-up': HiOutlineArrowTrendingUp,
};

const anchorItem = whyApvrData.items.find((item) => item.icon === 'network') ?? whyApvrData.items[0];
const supportingItems = whyApvrData.items.filter((item) => item !== anchorItem);
const topRightItems = supportingItems.slice(0, 2);
const bottomRowItems = supportingItems.slice(2, 5);

const hubNodes = [
  { label: 'Applications', Icon: HiOutlineGlobeAlt },
  { label: 'Data Platforms', Icon: HiOutlineCircleStack },
  { label: 'AI Workflows', Icon: HiOutlineCpuChip },
  { label: 'Cloud & APIs', Icon: HiOutlineCloud },
];

/**
 * Dark Navy Bento (#0B1E3A): 1 large connected-capabilities anchor + 5 readable principle cards.
 * Zero empty slots on desktop (6+6 top row, 4+4+4 bottom row). Vertical stack on mobile.
 */
export default function WhyApvrBento() {
  const AnchorIcon = iconMap[anchorItem.icon];

  return (
    <MotionConfig reducedMotion="user">
      <div class="flex flex-col gap-5 lg:gap-6">
        {/* Top Row: Large Anchor (6 cols) + 2 Stacked Principle Cards (6 cols) */}
        <div class="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
          <motion.article
            whileHover={{ y: -2 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            class="flex flex-col justify-between gap-8 rounded-[16px] border border-[rgba(60,114,252,0.42)] bg-[#10284A] p-7 sm:p-8 lg:col-span-6"
          >
            <div class="space-y-4">
              <div class="flex h-12 w-12 items-center justify-center rounded-xl border border-[rgba(122,162,255,0.45)] bg-primary text-white">
                <AnchorIcon className="h-6 w-6" aria-hidden="true" />
              </div>

              <div class="space-y-2.5">
                <p class="type-label text-[#7AA2FF]">Connected Delivery Model</p>
                <h3 class="font-[var(--font-heading)] text-2xl font-semibold leading-snug text-white">
                  {anchorItem.title}
                </h3>
                <p class="max-w-[54ch] text-base leading-[1.6] text-[#D8E2F0]">
                  {anchorItem.description}
                </p>
              </div>
            </div>

            {/* Clean architectural 2x2 capability hub */}
            <div class="grid grid-cols-2 gap-3 border-t border-[rgba(147,180,254,0.2)] pt-6">
              {hubNodes.map(({ label, Icon }) => (
                <div
                  key={label}
                  className="flex items-center gap-2.5 rounded-[10px] border border-[rgba(147,180,254,0.2)] bg-[#0B1E3A]/70 px-3.5 py-2.5"
                >
                  <Icon className="h-4 w-4 shrink-0 text-[#7AA2FF]" aria-hidden="true" />
                  <span className="text-xs font-semibold text-white sm:text-[13px]">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </motion.article>

          <div class="flex flex-col gap-5 lg:col-span-6 lg:gap-6">
            {topRightItems.map((item) => {
              const Icon = iconMap[item.icon];
              return (
                <motion.article
                  key={item.title}
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  class="flex flex-1 flex-col justify-center gap-3.5 rounded-[16px] border border-[rgba(147,180,254,0.2)] bg-[#12294A] p-6 transition-colors duration-200 hover:border-[rgba(122,162,255,0.5)] sm:p-7"
                >
                  <div class="flex h-10 w-10 items-center justify-center rounded-lg border border-[rgba(147,180,254,0.25)] bg-[#0B1E3A]/70 text-[#7AA2FF]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div class="space-y-1.5">
                    <h3 className="type-card-h3 text-white">{item.title}</h3>
                    <p class="text-sm leading-[1.6] text-[#CBD5E1]">{item.description}</p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Bottom Row: 3 Equal Principle Cards (4 + 4 + 4 = 12 cols) */}
        <div class="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
          {bottomRowItems.map((item) => {
            const Icon = iconMap[item.icon];
            return (
              <motion.article
                key={item.title}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                class="flex flex-col gap-3.5 rounded-[16px] border border-[rgba(147,180,254,0.2)] bg-[#12294A] p-6 transition-colors duration-200 hover:border-[rgba(122,162,255,0.5)] sm:p-7"
              >
                <div class="flex h-10 w-10 items-center justify-center rounded-lg border border-[rgba(147,180,254,0.25)] bg-[#0B1E3A]/70 text-[#7AA2FF]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div class="space-y-1.5">
                  <h3 className="type-card-h3 text-white">{item.title}</h3>
                  <p class="text-sm leading-[1.6] text-[#CBD5E1]">{item.description}</p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </MotionConfig>
  );
}
