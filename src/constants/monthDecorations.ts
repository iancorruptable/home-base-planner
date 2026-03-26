// Seasonal decorations for each month
export const MONTH_DECORATIONS: Record<number, { left: string; right: string; label: string }> = {
  0: { left: '\u2744\uFE0F \u26C4', right: '\u2744\uFE0F', label: 'January' },     // ❄️ ⛄  ❄️
  1: { left: '\uD83D\uDC95 \uD83C\uDFF9', right: '\uD83D\uDC9D \uD83D\uDC98', label: 'February' }, // 💕 🏹  💝 💘
  2: { left: '\u2618\uFE0F \uD83C\uDF40', right: '\uD83C\uDF08 \u2618\uFE0F', label: 'March' },    // ☘️ 🍀  🌈 ☘️
  3: { left: '\uD83C\uDF38 \uD83C\uDF37', right: '\uD83E\uDDCA \uD83C\uDF3C', label: 'April' },    // 🌸 🌷  🧊 🌼
  4: { left: '\uD83C\uDF3A \uD83C\uDF3B', right: '\uD83C\uDF39 \uD83C\uDF3E', label: 'May' },      // 🌺 🌻  🌹 🌾
  5: { left: '\u2600\uFE0F \uD83C\uDF1E', right: '\uD83C\uDF0A \uD83E\uDDCA', label: 'June' },     // ☀️ 🌞  🌊 🧊
  6: { left: '\uD83C\uDF86 \uD83C\uDF87', right: '\u2B50 \uD83C\uDF1F', label: 'July' },           // 🎆 🎇  ⭐ 🌟
  7: { left: '\uD83C\uDF3B \u2600\uFE0F', right: '\uD83C\uDF3E \uD83E\uDD95', label: 'August' },   // 🌻 ☀️  🌾 🦕
  8: { left: '\uD83C\uDF42 \uD83C\uDF41', right: '\uD83C\uDF43 \uD83C\uDF3E', label: 'September' },// 🍂 🍁  🍃 🌾
  9: { left: '\uD83C\uDF83 \uD83D\uDC7B', right: '\uD83E\uDD87 \uD83C\uDF19', label: 'October' },  // 🎃 👻  🦇 🌙
  10: { left: '\uD83C\uDF42 \uD83E\uDD83', right: '\uD83C\uDF3D \uD83C\uDF41', label: 'November' },// 🍂 🦃  🌽 🍁
  11: { left: '\uD83C\uDF84 \u2744\uFE0F', right: '\uD83C\uDF85 \uD83C\uDF81', label: 'December' },// 🎄 ❄️  🎅 🎁
};

export function getMonthDecorations(month: number) {
  return MONTH_DECORATIONS[month] ?? MONTH_DECORATIONS[0];
}
