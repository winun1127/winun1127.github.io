import type { Text } from "./i18n";

export const profile = {
  name: { ko: "차승언", en: "SeungEon Cha" },
  job: { ko: "AI 엔지니어", en: "AI engineer" },
  headline: {
    ko: "AI-ready 데이터를 구축하고, AX를 위한 AI\u00a0Agent를 만듭니다.",
    en: "I build AI-ready data, and the agents that put it to work.",
  },
  intro: {
    ko: "담당자의 암묵지를 AI가 쓸 수 있는 형태로 정리하고, 현업의 일을 덜어 주는 Agent를 설계하고 배포합니다. AI Agent 5종을 개발해 3개사 현업에 적용했습니다.",
    en: "I turn what experienced staff know into a form AI can use, then design and deploy agents that take work off their hands. Five agents so far, in use at three companies.",
  },
  email: "winun1127@gmail.com",
  links: [
    { label: "GitHub", href: "https://github.com/winun1127" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/%EC%8A%B9%EC%96%B8-%EC%B0%A8-9b7359335/" },
    { label: "Google Scholar", href: "https://scholar.google.com/citations?user=aYES_mAAAAAJ" },
  ],
};

export const otherProjects: { title: Text; org: Text; role: Text; period: string; slug?: string }[] = [
  {
    title: { ko: "Multi-Agent 기반 접근성 자동 진단 기술이전사업화", en: "Technology transfer of multi-agent accessibility audits" },
    org: { ko: "에스앤씨랩", en: "SNC Lab" },
    role: { ko: "참여연구원", en: "Researcher" },
    period: "2026.07 – 2027.03",
  },
  {
    title: { ko: "온디바이스 Tool Calling SLM 경량화", en: "On-device tool-calling SLM compression" },
    org: { ko: "서울과학기술대학교", en: "SeoulTech" },
    role: { ko: "개인 프로젝트", en: "Individual project" },
    period: "2026.11 – 2026.12",
    slug: "on-device-slm",
  },
  {
    title: { ko: "미래교실 교사용 AI 분석-생성-코칭 코파일럿", en: "AI copilot for teachers: analysis, content and coaching" },
    org: { ko: "과학기술정보통신부", en: "Ministry of Science and ICT" },
    role: { ko: "참여연구원", en: "Researcher" },
    period: "2023.07 – 2025.12",
  },
  {
    title: { ko: "실적 작성 및 분석 AI Agent PoC", en: "Proof of concept: business results reporting agent" },
    org: { ko: "현대코퍼레이션홀딩스", en: "Hyundai Corporation Holdings" },
    role: { ko: "실무책임자", en: "Project lead" },
    period: "2024.09 – 2024.10",
  },
  {
    title: { ko: "AI 기반 불법 대포통장 탐지 기술 연구", en: "Detecting fraudulent bank accounts with graph neural networks" },
    org: { ko: "온클레브", en: "onclev" },
    role: { ko: "실무책임자", en: "Project lead" },
    period: "2024.04 – 2024.09",
  },
];

export const papers: { venue: string; note?: Text; title: string; href?: string; major?: boolean }[] = [
  {
    venue: "CHI 2026 Extended Abstracts",
    major: true,
    note: {
      ko: "BK21+ 선정 Computer Science 분야 최우수학술대회 (채택률 38.2%)",
      en: "BK21+ top-tier computer science conference (38.2% acceptance rate)",
    },
    title: "Design System-Compliant User Interface Generation with LLM Agents: A Comparative Study of Context Engineering Strategies",
    href: "https://dl.acm.org/doi/full/10.1145/3772363.3798616",
  },
  {
    venue: "CHI 2025 Extended Abstracts",
    major: true,
    note: {
      ko: "BK21+ 선정 Computer Science 분야 최우수학술대회 (채택률 32.8%)",
      en: "BK21+ top-tier computer science conference (32.8% acceptance rate)",
    },
    title: "CLONE: Synthetic Guideline-based Clinical Reasoning with LLMs for Early Diagnosis of Mild Cognitive Impairment",
    href: "https://dl.acm.org/doi/full/10.1145/3706599.3720111",
  },
  {
    venue: "Applied Sciences 2024",
    major: true,
    note: { ko: "SCIE Q1 저널", en: "SCIE Q1 journal" },
    title: "The Impact of AI-based Course-Recommender System on Students' Course-Selection Decision-Making Process",
    href: "https://www.mdpi.com/2076-3417/14/9/3672",
  },
  {
    venue: "HCI Korea 2027",
    note: { ko: "게재 예정", en: "To appear" },
    title: "Sifting Out False Positives: Self-Verification of LLM Accessibility Audits with Cause-Derived Verification Rubric",
  },
  {
    venue: "HCI Korea 2027",
    note: { ko: "게재 예정", en: "To appear" },
    title: "Who Takes the Initiative? Comparing Proactive and On-Demand AI Support for Verifying LLM-Generated Code",
  },
  {
    venue: "HCI Korea 2026",
    title: "Evaluating LLM-based Agentic Approaches for Design Guidelines-Compliant User Interface Generation",
    href: "https://www.dbpia.co.kr/journal/articleDetail?nodeId=NODE12745764",
  },
  {
    venue: "HCI Korea 2025",
    title: "Effects of Tool Description Language on Language Model's Tool Calling in Korean Dialogue",
    href: "https://www.dbpia.co.kr/journal/articleDetail?nodeId=NODE12131535",
  },
  {
    venue: "한국방송·미디어공학회 2024",
    title: "Hybrid RAG: Enhancing Graph Retrieval-Augmented Generation through Vector Similarity-based Search",
    href: "https://www.dbpia.co.kr/journal/articleDetail?nodeId=NODE11995493",
  },
];

export const patents: { title: Text; no: string; status: Text }[] = [
  {
    title: { ko: "멀티 에이전트 기반 웹 접근성 자동 진단 시스템 및 방법", en: "Multi-agent system and method for automated web accessibility audits" },
    no: "10-2026-0063068",
    status: { ko: "출원", en: "Filed" },
  },
  {
    title: { ko: "LLM 기반 AI 에이전트를 활용한 디자인 가이드라인 준수 UI 자동생성 시스템", en: "Guideline-compliant UI generation system using LLM-based agents" },
    no: "10-2025-0199887",
    status: { ko: "가출원", en: "Provisional" },
  },
  {
    title: { ko: "이상 거래 탐지를 위한 멀티모달 기반 예측 모델 서버 및 구동 방법", en: "Multimodal prediction server and method for detecting abnormal transactions" },
    no: "10-2024-0117104",
    status: { ko: "출원", en: "Filed" },
  },
  {
    title: { ko: "다중 에이전트를 이용한 뉴스레터 생성 방법 및 장치", en: "Method and apparatus for newsletter generation using multiple agents" },
    no: "10-2024-0102213",
    status: { ko: "출원", en: "Filed" },
  },
];

export const skills: { group: Text; items: string }[] = [
  { group: { ko: "LLM · Agent", en: "LLM and agents" }, items: "LangChain, LangGraph, Vercel AI SDK, MCP, Skills, Multi-Agent, RAG, vLLM, Ollama" },
  { group: { ko: "모델 경량화", en: "Model compression" }, items: "SFT, Pruning, Knowledge Distillation, Quantization, LiteRT-LM" },
  { group: { ko: "언어 · 프레임워크", en: "Languages and frameworks" }, items: "Python, TypeScript, Next.js, FastAPI, PyTorch" },
  { group: { ko: "데이터 · 백엔드", en: "Data and backend" }, items: "PostgreSQL, SQL, Prisma, Pandas, NumPy, Supabase, Convex" },
  { group: { ko: "인프라 · 협업", en: "Infrastructure and collaboration" }, items: "Docker, Linux, GitHub, GitLab, Slack, Jira, Confluence" },
];

export const history: { group: Text; items: { what: Text; detail?: Text; when: string }[] }[] = [
  {
    group: { ko: "학력", en: "Education" },
    items: [
      {
        what: { ko: "서울과학기술대학교 석사", en: "M.S., Seoul National University of Science and Technology" },
        detail: { ko: "인공지능응용학과, 학석사연계과정. GPA 4.14 / 4.5", en: "Applied AI, combined bachelor's–master's program. GPA 4.14 / 4.5" },
        when: "2025.09 – 2027.02",
      },
      {
        what: { ko: "서울과학기술대학교 학사", en: "B.S., Seoul National University of Science and Technology" },
        detail: { ko: "스마트ICT융합공학, 인공지능응용학 복수전공. GPA 4.25 / 4.5", en: "Double major in Smart ICT Convergence Engineering and Applied AI. GPA 4.25 / 4.5" },
        when: "2019.03 – 2025.08",
      },
    ],
  },
  {
    group: { ko: "경력", en: "Experience" },
    items: [
      {
        what: { ko: "인간중심 인공지능 연구실(HAI Lab) 석사과정", en: "Graduate researcher, Human-centered AI (HAI) Lab" },
        detail: { ko: "현업 업무 효율화를 위한 AI Agent 연구", en: "AI agents for workplace transformation" },
        when: "2025.09 – 2026.12",
      },
      {
        what: { ko: "인간중심 인공지능 연구실(HAI Lab) 학부연구원", en: "Undergraduate researcher, Human-centered AI (HAI) Lab" },
        detail: { ko: "AI Agent, 그리고 금융·의료·교육 분야 AI 연구", en: "AI agents, and AI for finance, healthcare and education" },
        when: "2022.01 – 2025.08",
      },
    ],
  },
  {
    group: { ko: "장학 · 수상", en: "Scholarships and awards" },
    items: [
      { what: { ko: "석사우수장학금(이공계), 한국장학재단", en: "Master's Excellence Scholarship (STEM), Korea Student Aid Foundation" }, when: "2025 – 2026" },
      { what: { ko: "AI 서울테크 대학원 장학금, 서울장학재단", en: "AI Seoul Tech Graduate Scholarship, Seoul Scholarship Foundation" }, when: "2025" },
      { what: { ko: "국가우수장학금(이공계), 한국장학재단", en: "National Excellence Scholarship (STEM), Korea Student Aid Foundation" }, when: "2023 – 2024" },
      { what: { ko: "소방안전 AI예측 경진대회 최우수상", en: "Top prize (최우수상), Fire Safety AI Prediction Competition" }, when: "2021" },
    ],
  },
];
