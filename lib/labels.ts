// Korean display labels for values stored in English in lib/data.
const STATUS_LABELS: Record<string, string> = {
  Completed: "완료",
  WIP: "진행 중",
};

const PUBLICATION_TYPE_LABELS: Record<string, string> = {
  Conference: "학술대회",
  Journal: "저널",
  Report: "연구보고서",
};

export const statusLabel = (status: string) => STATUS_LABELS[status] ?? status;
export const publicationTypeLabel = (type: string) =>
  PUBLICATION_TYPE_LABELS[type] ?? type;

const TAG_LABELS: Record<string, string> = {
  "AI Agent": "AI 에이전트",
  "Multi-Agent": "멀티 에이전트",
  "Design System": "디자인 시스템",
  "Data Analysis": "데이터 분석",
  Accessibility: "접근성",
  QC: "품질관리(QC)",
  "Tool Calling": "도구 호출",
  Reasoning: "추론",
  "Medical AI": "의료 AI",
  "Recommender System": "추천 시스템",
  "Speed Dating": "스피드 데이팅",
  FDS: "이상거래탐지(FDS)",
  DL: "딥러닝",
  "Digital Biomarker": "디지털 바이오마커",
  AIEd: "AI 교육(AIEd)",
};

export const tagLabel = (tag: string) => TAG_LABELS[tag] ?? tag;
