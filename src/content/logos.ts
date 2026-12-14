/** The client's own logos (trimmed from the original sites) and their colours. */
export const logos = {
  home: { src: "/img/logo/home.webp", w: 500, h: 227, color: "#4E1A5A", wave: "#C9A3E0" },
  office: { src: "/img/logo/office.webp", w: 500, h: 227, color: "#B08A55", wave: "#F1D9A8" },
  yacht: { src: "/img/logo/yacht.webp", w: 500, h: 227, color: "#2F8FDC", wave: "#A9D3F5" },
  dress: { src: "/img/logo/dress.webp", w: 500, h: 227, color: "#C873AE", wave: "#F2C6E2" },
  ozone: { src: "/img/logo/ozone.webp", w: 456, h: 208, color: "#3AA5AE", wave: "#C25AA8" },
  vasalok: { src: "/img/logo/vasalok.webp", w: 340, h: 233, color: "#E5337D", wave: "#FFC2DA" },
} as const;

export type LogoKey = keyof typeof logos;
