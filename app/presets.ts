// Must match lib/presets.ts in spotzr-mobile and public.is_preset_pic() in spotzr-api.
const PRESETS: Record<string, { emoji: string; color: string }> = {
  taco: { emoji: "🌮", color: "#FDE68A" },
  coffee: { emoji: "☕", color: "#E7D3C1" },
  ramen: { emoji: "🍜", color: "#FECACA" },
  beer: { emoji: "🍺", color: "#FCD34D" },
  pizza: { emoji: "🍕", color: "#FDBA74" },
  croissant: { emoji: "🥐", color: "#FEF3C7" },
  sushi: { emoji: "🍣", color: "#BFDBFE" },
  burger: { emoji: "🍔", color: "#D9F99D" },
  donut: { emoji: "🍩", color: "#FBCFE8" },
  wine: { emoji: "🍷", color: "#DDD6FE" },
  chili: { emoji: "🌶️", color: "#BBF7D0" },
  boba: { emoji: "🧋", color: "#E9D5FF" },
};

// A 'preset:<key>' pic as the database stores it; anything else (null, unknown key) is undefined.
export function presetPic(pic: string | null | undefined) {
  return pic?.startsWith("preset:") ? PRESETS[pic.slice("preset:".length)] : undefined;
}
