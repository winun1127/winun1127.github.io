export type Lang = "ko" | "en";
export type Text = { ko: string; en: string };

export const path = (lang: Lang, to = "") =>
  (lang === "en" ? "/en/" : "/") + to;

export const ui = {
  projects: { ko: "프로젝트", en: "Projects" },
  research: { ko: "연구", en: "Research" },
  background: { ko: "이력", en: "Background" },
  contact: { ko: "연락처", en: "Contact" },
  skip: { ko: "본문으로 건너뛰기", en: "Skip to content" },
  before: { ko: "이전", en: "Before" },
  built: { ko: "구축한 것", en: "What I built" },
  now: { ko: "지금", en: "Now" },
  read: { ko: "자세히 보기", en: "Read the case" },
  next: { ko: "다음 프로젝트", en: "Next project" },
} satisfies Record<string, Text>;
