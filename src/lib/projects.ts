import type { ImageMetadata } from "astro";
import qc from "../assets/qc-agent.png";
import a11y from "../assets/a11y-agent.jpg";
import uiAgent from "../assets/ui-agent.png";
import ondevice from "../assets/ondevice-agent.png";
import type { Text } from "./i18n";

export type Chart = {
  title: Text;
  note?: Text;
  max: number;
  rows: { label: Text; value: number; shown: string; final?: boolean }[];
};
export type Project = {
  /** true면 첫 화면의 큰 소개 대신 "그 밖의 프로젝트"에서 연결합니다. */
  minor?: boolean;
  slug: string;
  client: Text;
  title: Text;
  short: Text;
  summary: Text;
  period: string;
  role: Text;
  stack: string[];
  image: ImageMetadata;
  alt: Text;
  result: { big: Text; from: Text; label: Text };
  /** 현업이 어떻게 바뀌었는가: 이전, 구축한 것, 지금 */
  change: { before: Text; built: Text; now: Text };
  problem: Text[];
  work: { title: Text; body: Text }[];
  decisions: { title: Text; body: Text }[];
  metrics: { value: Text; label: Text }[];
  charts: Chart[];
  method: Text;
  links: { text: Text; href: string }[];
};

export const projects: Project[] = [
  {
    slug: "qc-data-agent",
    client: { ko: "아이센스", en: "i-SENS" },
    title: {
      ko: "혈당측정기 품질 데이터 분석 Agent",
      en: "Quality-data agent for glucose meters",
    },
    short: { ko: "품질 데이터 분석", en: "Quality data analysis" },
    summary: {
      ko: "담당자만 알던 제품별 판정 기준을 지식베이스로 옮기고, 그 기준을 찾아 읽은 뒤 분석하는 Agent를 만들었습니다.",
      en: "I moved product-specific criteria that only the staff knew into a knowledge base, then built an agent that looks them up before it analyzes anything.",
    },
    period: "2026.06 – 2026.11",
    role: {
      ko: "참여연구원, 3인 팀. 지식베이스 구축과 모니터링·분석 기능 전담",
      en: "Researcher in a team of three. Owned the knowledge base, monitoring and analysis",
    },
    stack: ["LangChain", "Vercel AI SDK", "FastMCP", "vLLM", "FastAPI", "Pandas", "Next.js", "PostgreSQL", "Docker"],
    image: qc,
    alt: {
      ko: "분석 Agent 화면. 왼쪽 대화에서 라인별 성능 차이를 묻고, 오른쪽에 막대그래프 결과가 열려 있다. 측정값은 흐림 처리되어 있다.",
      en: "The analysis agent: a chat about performance by production line on the left, bar charts on the right. Measured values are blurred.",
    },
    result: {
      big: { ko: "24초", en: "24 sec" },
      from: { ko: "이전에는 약 20분", en: "Down from about 20 minutes" },
      label: { ko: "Lot 1건 데이터 처리", en: "processing one lot" },
    },
    change: {
      before: { ko: "성능 지표 산출부터 원인 파악까지 모두 수기로 처리", en: "Everything by hand, from metrics to root causes" },
      built: { ko: "흩어진 문서와 암묵지를 모은 지식베이스", en: "A knowledge base of scattered documents and tacit knowledge" },
      now: { ko: "담당자가 대화로 묻고 분석 결과를 받아 봅니다", en: "Staff ask in chat and get the analysis back" },
    },
    problem: [
      {
        ko: "SD, CV% 같은 성능 지표를 산출하고, 종합 Excel에 쌓고, 경향과 원인을 파악하는 전 과정이 수기였습니다.",
        en: "Computing metrics such as SD and CV%, collecting them in a master spreadsheet, and tracing trends and causes were all done by hand.",
      },
      {
        ko: "판정 기준은 여러 문서에 흩어져 있었고, 제품별 출하 사양과 분석 방법은 담당자의 머릿속에만 있었습니다.",
        en: "Criteria were scattered across documents, and product specifications and analysis methods lived only in the heads of the people in charge.",
      },
    ],
    work: [
      {
        title: { ko: "지식베이스", en: "Knowledge base" },
        body: {
          ko: "흩어진 문서와 암묵지를 OKF(Open Knowledge Format)로 정리했습니다. 현업이 직접 고치고 관리하기 쉬운 형식입니다.",
          en: "Organized scattered documents and tacit knowledge in OKF (Open Knowledge Format), which the staff can edit and maintain themselves.",
        },
      },
      {
        title: { ko: "분석 Agent", en: "Analysis agent" },
        body: {
          ko: "LangChain 기반 ReAct Agent가 Grep과 Read로 기준을 찾고, 분석 도구를 호출해 결과를 해석합니다.",
          en: "A LangChain ReAct agent finds criteria with Grep and Read, calls analysis tools, and interprets what comes back.",
        },
      },
      {
        title: { ko: "MCP 서버", en: "MCP server" },
        body: {
          ko: "자주 쓰는 분석을 도구 7종으로 미리 정의하고, 나머지 요청은 Text-to-SQL로 처리합니다. 웹 앱과 분리해 다른 서비스에서도 쓸 수 있습니다.",
          en: "Seven predefined tools cover frequent analyses and Text-to-SQL handles the rest. It is separate from the web app, so other services can call it too.",
        },
      },
      {
        title: { ko: "모니터링 대시보드", en: "Monitoring dashboard" },
        body: {
          ko: "현업의 의견 40건을 반영해 제품군별 정확도와 정밀도를 보는 화면을 함께 설계했습니다.",
          en: "Designed with the staff, drawing on 40 pieces of their feedback, to track accuracy and precision by product family.",
        },
      },
    ],
    decisions: [
      {
        title: {
          ko: "정리 업무에는 Agent를 쓰지 않았습니다",
          en: "No agent for the data preparation",
        },
        body: {
          ko: "수작업을 단계별로 뜯어보니 전부 규칙 기반 연산이었습니다. LLM 없이 Python 파이프라인으로 처음부터 끝까지 처리합니다.",
          en: "Broken into steps, the manual work turned out to be rule-based throughout. A Python pipeline handles it end to end without an LLM.",
        },
      },
      {
        title: {
          ko: "RAG 대신 원문을 찾아 읽게 했습니다",
          en: "Reading the source text instead of RAG",
        },
        body: {
          ko: "유사도 검색은 비슷한 제품명을 혼동할 수 있습니다. 판정 기준을 원문 그대로 조회해야 근거 있는 해석이 가능합니다.",
          en: "Similarity search can confuse products with similar names. Interpretation needs the criteria exactly as written.",
        },
      },
      {
        title: {
          ko: "로컬 모델의 한계를 분석 도구로 보완했습니다",
          en: "Analysis tools to back up a local model",
        },
        body: {
          ko: "Agent가 직접 계산하지 않고 분석 도구를 호출해 결과를 해석하게 했습니다. 로컬 모델로도 정확성과 일관성을 확보했습니다.",
          en: "The agent calls analysis tools and interprets the results instead of calculating by itself, which kept answers accurate and consistent even on a local model.",
        },
      },
    ],
    metrics: [
      { value: { ko: "약 98%", en: "About 98%" }, label: { ko: "Lot 1건당 처리 시간 단축", en: "less processing time per lot" } },
      { value: { ko: "월 17명", en: "17 people" }, label: { ko: "사내 배포 후 월간 사용자", en: "monthly users after in-house release" } },
      { value: { ko: "9명", en: "9 people" }, label: { ko: "SW·AI 교육과 시스템 인수인계", en: "trained on the system at handover" } },
    ],
    charts: [],
    method: {
      ko: "기존 시간은 담당자의 업무 녹화 영상으로, 개선 시간은 담당자가 Agent로 정리부터 분석까지 전 과정을 수행해 측정했습니다.",
      en: "The original time comes from a screen recording of the person in charge; the new time is the same person completing the whole process with the agent.",
    },
    links: [],
  },
  {
    slug: "accessibility-audit-agent",
    client: { ko: "에스앤씨랩", en: "SNC Lab" },
    title: {
      ko: "웹 접근성 자동 진단 Agent",
      en: "Web accessibility audit agent",
    },
    short: { ko: "웹 접근성 진단", en: "Accessibility audit" },
    summary: {
      ko: "평균 2주가 걸리던 전문가의 진단 절차를 매뉴얼로 명세하고, 그 기준대로 진단해 보고서까지 쓰는 Agent를 만들었습니다.",
      en: "I wrote down an expert audit that took two weeks on average as a manual, then built an agent that follows it and writes the report.",
    },
    period: "2025.09 – 2026.08",
    role: {
      ko: "실무책임자, 2인 팀. 전문가의 진단을 모방하는 Agent 전담",
      en: "Project lead in a team of two. Owned the agent that emulates the expert",
    },
    stack: ["LangGraph", "LangChain", "Playwright", "MCP", "Skills", "Next.js", "PostgreSQL", "Docker"],
    image: a11y,
    alt: {
      ko: "진단 화면. 왼쪽에 Agent의 작업 과정, 오른쪽에 대체 텍스트 위반 8건과 문제 코드, 수정 코드를 담은 보고서가 있다.",
      en: "The audit screen: agent steps on the left, and a report on the right listing eight alt-text violations with the faulty and corrected code.",
    },
    result: {
      big: { ko: "8분", en: "8 min" },
      from: { ko: "이전에는 약 2주", en: "Down from about 2 weeks" },
      label: { ko: "웹 접근성 진단", en: "auditing accessibility" },
    },
    change: {
      before: { ko: "전문가가 페이지를 일일이 확인하고 보고서를 작성", en: "An expert inspected every page and wrote the report" },
      built: { ko: "검사항목별 판정 기준을 명세한 진단 매뉴얼", en: "An audit manual with criteria for each item" },
      now: { ko: "Agent가 진단하고 수정 코드를 담은 보고서까지 씁니다", en: "The agent audits and writes a report with corrected code" },
    },
    problem: [
      {
        ko: "접근성 전문가가 페이지를 직접 확인하고 보고서를 쓰는 데 평균 2주가 걸렸습니다.",
        en: "An accessibility expert needed two weeks on average to inspect pages and write the report.",
      },
      {
        ko: "처음 만든 자율형 ReAct Agent는 실행할 때마다 스크립트를 새로 써서, 검사 대상 개수가 37%의 경우에 달라지고 판정이 평균 23% 번복됐습니다.",
        en: "My first version, a free-running ReAct agent, rewrote its scripts on every run: the number of elements checked changed in 37% of cases and verdicts flipped 23% of the time on average.",
      },
    ],
    work: [
      {
        title: { ko: "진단 절차 분석", en: "Procedure analysis" },
        body: {
          ko: "접근성 전문가 2인과 함께 절차를 분석하고, KWCAG 검사항목별 판정 기준을 매뉴얼로 명세했습니다.",
          en: "Worked through the procedure with two accessibility experts and wrote a manual of criteria for each KWCAG (Korean web accessibility guideline) item.",
        },
      },
      {
        title: { ko: "Agentic Workflow", en: "Agentic workflow" },
        body: {
          ko: "LangGraph로 선별과 판정을 고정된 코드로 먼저 수행하고, 남은 요소만 Agent에 넘깁니다.",
          en: "In LangGraph, fixed code selects and judges first, and only the undecided elements are handed to the agent.",
        },
      },
      {
        title: { ko: "동적 분석", en: "Dynamic analysis" },
        body: {
          ko: "Agent가 Playwright로 화면을 보고 키보드를 조작하며, 코드로는 확인할 수 없는 위반을 판단합니다.",
          en: "The agent views the page and operates the keyboard through Playwright to judge violations code cannot see.",
        },
      },
      {
        title: { ko: "과제 운영", en: "Project lead" },
        body: {
          ko: "격주 회의를 이끌었고, 특허 1건 출원과 후속 기술이전사업화 과제로 이어졌습니다.",
          en: "Ran biweekly meetings; the work led to a patent application and a follow-up technology-transfer project.",
        },
      },
    ],
    decisions: [
      {
        title: { ko: "실행할 때마다 달라지던 진단을 고정했습니다", en: "Audits that no longer change between runs" },
        body: {
          ko: "자율형 Agent 대신 선별과 판정 순서가 정해진 Workflow로 다시 설계했습니다. 3회 반복 진단의 유사도가 0.481에서 0.827로 올랐습니다.",
          en: "I replaced the free-running agent with a workflow that selects and judges in a fixed order. Similarity across three runs rose from 0.481 to 0.827.",
        },
      },
      {
        title: { ko: "화면을 봐야 아는 위반까지 찾습니다", en: "Violations you can only see on screen" },
        body: {
          ko: "화면과 설명이 모순되는지, 이미지 속 수치가 빠졌는지, 검색 버튼을 ‘돋보기’라고만 했는지는 화면을 봐야 압니다.",
          en: "Whether the text contradicts the image, omits a figure in it, or calls a search button a “magnifying glass” takes looking at the screen.",
        },
      },
    ],
    metrics: [
      { value: { ko: "91%", en: "91%" }, label: { ko: "전문가 진단과의 일치도", en: "agreement with the expert's audit" } },
      { value: { ko: "약 60%", en: "About 60%" }, label: { ko: "1차 시도 대비 토큰 절감", en: "fewer tokens than the first version" } },
      { value: { ko: "약 72%", en: "About 72%" }, label: { ko: "1차 시도 대비 일관성 향상", en: "more consistent than the first version" } },
    ],
    charts: [
      {
        title: { ko: "토큰 사용량", en: "Tokens used" },
        note: { ko: "낮을수록 좋음", en: "Lower is better" },
        max: 137.3,
        rows: [
          { label: { ko: "1차 ReAct Agent", en: "First ReAct agent" }, value: 137.3, shown: "137.3K" },
          { label: { ko: "최종 Workflow", en: "Final workflow" }, value: 55.3, shown: "55.3K", final: true },
        ],
      },
      {
        title: { ko: "3회 반복 진단의 유사도", en: "Similarity across three runs" },
        note: { ko: "Jaccard 유사도, 높을수록 일관됨", en: "Jaccard similarity, higher is more consistent" },
        max: 1,
        rows: [
          { label: { ko: "1차 ReAct Agent", en: "First ReAct agent" }, value: 0.481, shown: "0.481" },
          { label: { ko: "최종 Workflow", en: "Final workflow" }, value: 0.827, shown: "0.827", final: true },
        ],
      },
    ],
    method: {
      ko: "일치도는 웹페이지 80개에서 KWCAG 항목별 준수·위반 판정을 비교한 단순 일치율입니다. 진단 시간은 전문가의 직접 진단과 비교했습니다.",
      en: "Agreement is the simple match rate of pass/fail verdicts per KWCAG item over 80 web pages. Audit time is compared with an expert's manual audit.",
    },
    links: [],
  },
  {
    slug: "design-system-ui-agent",
    client: { ko: "현대자동차", en: "Hyundai Motor" },
    title: {
      ko: "디자인 시스템을 지키는 UI 생성 Agent",
      en: "UI agent that follows the design system",
    },
    short: { ko: "UI 생성", en: "UI generation" },
    summary: {
      ko: "PDF로만 있던 디자인 가이드라인을 Agent가 가져다 쓰는 컴포넌트로 바꿔, 현업이 대화로 직접 화면을 만들게 했습니다.",
      en: "I turned a design guideline that existed only as a PDF into components an agent can use, so staff can build their own screens by chatting.",
    },
    period: "2025.06 – 2026.01",
    role: {
      ko: "실무책임자, 2인 팀. UI 생성 Agent 전담",
      en: "Project lead in a team of two. Owned the UI generation agent",
    },
    stack: ["LangChain", "Vercel AI SDK", "shadcn/ui Registry", "MCP", "React", "Tailwind CSS", "Next.js", "Convex", "Docker"],
    image: uiAgent,
    alt: {
      ko: "UI 생성 화면. 왼쪽 대화에 이미지를 올려 같은 화면을 요청하고, 오른쪽 미리보기에 생성된 대시보드가 보인다. 업무 내용은 흐림 처리되어 있다.",
      en: "The UI generator: an image and request in the chat on the left, the generated dashboard in a preview on the right. Business content is blurred.",
    },
    result: {
      big: { ko: "9시간 20분 절감", en: "9 h 20 min saved" },
      from: { ko: "실무자가 체감한 평균(약)", en: "Average by users' own estimate (approx.)" },
      label: { ko: "대시보드 UI 1개 제작", en: "building one dashboard" },
    },
    change: {
      before: { ko: "UI를 만들 사람이 없어 외주에 의존", en: "No one to build UI, so work was outsourced" },
      built: { ko: "디자인 규칙을 담은 React 컴포넌트 23종", en: "23 React components that carry the design rules" },
      now: { ko: "실무자가 대화로 직접 화면을 만들고 고칩니다", en: "Staff build and refine screens themselves in chat" },
    },
    problem: [
      {
        ko: "팀에 UI를 디자인하고 개발할 사람이 없어 외주에 의존했고, 비용이 높고 효율이 낮았습니다.",
        en: "With nobody on the team to design or build UI, they relied on outsourcing, which was costly and inefficient.",
      },
      {
        ko: "가이드라인이 PDF로만 있어 잘 지켜지지 않았고, 화면마다 모양이 달랐습니다.",
        en: "The guideline existed only as a PDF, so it was rarely followed and every screen looked different.",
      },
    ],
    work: [
      {
        title: { ko: "컴포넌트 Registry", en: "Component registry" },
        body: {
          ko: "PDF의 색상, 여백, 상태 규칙을 React 컴포넌트 23종에 담고 shadcn/ui 규격의 Registry로 만들었습니다.",
          en: "Built the PDF's color, spacing and state rules into 23 React components, published as a shadcn/ui registry.",
        },
      },
      {
        title: { ko: "UI 생성 Agent", en: "UI generation agent" },
        body: {
          ko: "LangChain 기반 ReAct Agent가 MCP로 컴포넌트를 검색하고 가져와 화면을 조립합니다.",
          en: "A LangChain ReAct agent searches and imports components over MCP, then assembles the screen.",
        },
      },
      {
        title: { ko: "실시간 미리보기", en: "Live preview" },
        body: {
          ko: "생성한 코드를 Docker 샌드박스에서 실행해, 실무자가 결과를 보며 말로 고칠 수 있습니다.",
          en: "Generated code runs in a Docker sandbox, so users see the result and refine it in plain language.",
        },
      },
      {
        title: { ko: "배포와 평가", en: "Release and evaluation" },
        body: {
          ko: "사내에 배포해 실무자 21명과 평가했고, 현업 팀이 실제로 사용하고 있습니다.",
          en: "Released in-house and evaluated with 21 practitioners; a team there uses it in its work.",
        },
      },
    ],
    decisions: [
      {
        title: { ko: "규칙을 글로 주는 방식은 제외했습니다", en: "Rules as text were ruled out" },
        body: {
          ko: "가이드라인을 프롬프트에 넣거나 RAG로 찾아 주면 생성할 때마다 세부 스타일이 달라졌습니다. 미준수 항목의 80% 이상이 규칙 누락이었습니다.",
          en: "With the guideline in the prompt or retrieved by RAG, details changed on every run. Over 80% of the failures were rules left out.",
        },
      },
      {
        title: { ko: "토큰이 늘어도 정확한 준수를 택했습니다", en: "Compliance over token cost" },
        body: {
          ko: "Registry 방식은 RAG보다 토큰을 약 3배 쓰지만, 규칙 누락이 413건에서 12건으로 줄었습니다. 고객에게 필요한 것은 정밀한 준수였습니다.",
          en: "The registry uses about three times the tokens of RAG, but omitted rules fell from 413 to 12. Precise compliance was what the client needed.",
        },
      },
    ],
    metrics: [
      { value: { ko: "95.08%", en: "95.08%" }, label: { ko: "디자인 시스템 준수율", en: "design-system compliance" } },
      { value: { ko: "43.9%", en: "43.9%" }, label: { ko: "UI 제작에 대한 부정적 인식 개선", en: "drop in negative perceptions of UI work" } },
      { value: { ko: "21명", en: "21 people" }, label: { ko: "직접 UI를 만들며 평가한 실무자", en: "practitioners built UIs to evaluate it" } },
    ],
    charts: [
      {
        title: { ko: "제공 방식별 디자인 시스템 준수율", en: "Compliance by how the guideline is supplied" },
        note: { ko: "화면 6종을 3회씩 생성", en: "Six screens, three runs each" },
        max: 100,
        rows: [
          { label: { ko: "문서 전체를 프롬프트에", en: "Whole document in prompt" }, value: 70.98, shown: "70.98%" },
          { label: { ko: "RAG", en: "RAG" }, value: 84.55, shown: "84.55%" },
          { label: { ko: "Registry + MCP", en: "Registry + MCP" }, value: 95.08, shown: "95.08%", final: true },
        ],
      },
      {
        title: { ko: "UI 구현의 시간 부담", en: "Time burden of building UI" },
        note: { ko: "5점 척도, 낮을수록 좋음", en: "Five-point scale, lower is better" },
        max: 5,
        rows: [
          { label: { ko: "사용 전", en: "Before" }, value: 4.29, shown: "4.29" },
          { label: { ko: "사용 후", en: "After" }, value: 2.24, shown: "2.24", final: true },
        ],
      },
      {
        title: { ko: "세부 규칙 누락에 대한 우려", en: "Worry about missing detailed rules" },
        note: { ko: "5점 척도, 낮을수록 좋음", en: "Five-point scale, lower is better" },
        max: 5,
        rows: [
          { label: { ko: "사용 전", en: "Before" }, value: 3.76, shown: "3.76" },
          { label: { ko: "사용 후", en: "After" }, value: 2.38, shown: "2.38", final: true },
        ],
      },
    ],
    method: {
      ko: "실무자 21명이 원하는 UI를 직접 만든 뒤 설문에 답했습니다. 절감 시간은 사후 단일 문항의 자가 보고이고, 인식은 7개 문항의 사전·사후 변화율입니다. 준수율은 LLM-as-a-Judge 체크리스트로 평가했습니다.",
      en: "21 practitioners each built a UI they wanted, then answered a survey. Time saved is self-reported in a single question; perception is the change over seven items before and after. Compliance was scored with an LLM-as-a-judge checklist.",
    },
    links: [
      { text: { ko: "CHI 2026 Extended Abstracts", en: "CHI 2026 Extended Abstracts" }, href: "https://dl.acm.org/doi/full/10.1145/3772363.3798616" },
      { text: { ko: "HCI Korea 2026 논문", en: "HCI Korea 2026 paper" }, href: "https://www.dbpia.co.kr/journal/articleDetail?nodeId=NODE12745764" },
    ],
  },
  {
    minor: true,
    slug: "on-device-slm",
    client: { ko: "서울과학기술대학교", en: "SeoulTech" },
    title: { ko: "온디바이스 Tool Calling SLM 경량화", en: "On-device tool-calling SLM compression" },
    short: { ko: "온디바이스 SLM 경량화", en: "On-device SLM" },
    summary: {
      ko: "Qwen3-4B를 직접 경량화해, 클라우드 없이 스마트폰 안에서 앱 기능을 호출하는 Agent를 만들었습니다.",
      en: "I compressed Qwen3-4B and built an agent that calls app functions entirely on a smartphone, without the cloud.",
    },
    period: "2026.11 – 2026.12",
    role: { ko: "개인 프로젝트, 1인 수행. 「차세대인공지능」 Term Project", en: "Individual term project for the Next-Generation AI course" },
    stack: ["PyTorch", "Qwen3-4B", "SFT", "Pruning", "Knowledge Distillation", "Quantization", "LiteRT-LM", "Android AppFunctions"],
    image: ondevice,
    alt: {
      ko: "스마트폰 화면 두 개. 왼쪽 Agent에 Alice Smith에게 늦는다고 문자를 보내 달라고 하자 연락처 검색과 메시지 전송 함수를 차례로 호출했고, 오른쪽 채팅 앱에 메시지가 전송되어 있다.",
      en: "Two phone screens. On the left, asked to text Alice Smith, the agent calls a contact search and then a send-message function. On the right, the message appears in the chat app.",
    },
    result: {
      big: { ko: "1.12GB", en: "1.12 GB" },
      from: { ko: "원본은 8.06GB", en: "Down from 8.06 GB" },
      label: { ko: "모델 크기", en: "model size" },
    },
    change: {
      before: { ko: "공식 샘플 Agent는 클라우드의 Gemini를 호출", en: "The official sample agent calls Gemini in the cloud" },
      built: { ko: "파라미터를 절반으로 줄인 Tool Calling 모델", en: "A tool-calling model with half the parameters" },
      now: { ko: "추론과 앱 기능 실행이 모두 스마트폰 안에서 끝납니다", en: "Inference and app actions all happen on the phone" },
    },
    problem: [
      {
        ko: "클라우드 모델로 스마트폰 앱을 다루면 개인 데이터가 기기 밖으로 나갑니다.",
        en: "Controlling phone apps through a cloud model sends personal data off the device.",
      },
      {
        ko: "원본 Qwen3-4B는 8.06GB입니다. 함수 호출을 학습시키고 INT4로 줄여도 스마트폰에서 응답하는 데 약 12초가 걸렸습니다.",
        en: "Qwen3-4B is 8.06 GB. Even fine-tuned and quantized to INT4, it took about 12 seconds to respond on the phone.",
      },
    ],
    work: [
      {
        title: { ko: "학습 데이터와 SFT", en: "Training data and SFT" },
        body: {
          ko: "함수 12개에 대한 합성 데이터로 학습 10,150행과 테스트 1,015행을 만들었습니다. SFT로 정확도를 60.9%에서 96.7%로 올렸습니다.",
          en: "Built synthetic data for 12 functions: 10,150 training and 1,015 test rows. SFT raised accuracy from 60.9% to 96.7%.",
        },
      },
      {
        title: { ko: "Pruning과 Knowledge Distillation", en: "Pruning and knowledge distillation" },
        body: {
          ko: "중요도가 낮은 레이어와 MLP 폭을 잘라 내고 KD로 정확도를 복구하는 과정을 반복해, 파라미터를 4.02B에서 1.98B로 줄였습니다.",
          en: "Repeatedly cut the least important layers and MLP width, then recovered accuracy with KD, going from 4.02B to 1.98B parameters.",
        },
      },
      {
        title: { ko: "INT4 양자화", en: "INT4 quantization" },
        body: {
          ko: "LiteRT-LM 변환기로 block-32 INT4 양자화를 적용했습니다. 정확도 손실은 0.9%p였습니다.",
          en: "Applied block-32 INT4 with the LiteRT-LM converter, losing 0.9 percentage points of accuracy.",
        },
      },
      {
        title: { ko: "Android Agent", en: "Android agent" },
        body: {
          ko: "공식 AppFunctions 샘플의 클라우드 호출을 온디바이스 실행으로 바꾸고, 일정 앱과 할 일 앱을 직접 만들어 연결했습니다.",
          en: "Replaced the cloud calls in the official AppFunctions sample with on-device inference, and built calendar and to-do apps for it to control.",
        },
      },
    ],
    decisions: [
      {
        title: { ko: "더 작은 모델 대신 정확도 기준을 지켰습니다", en: "Accuracy bar before a smaller model" },
        body: {
          ko: "3라운드까지 줄이면 0.79GB가 되지만 정확도가 80.8%로 떨어져 합격 기준 85%에 못 미쳤습니다. 90.5%를 유지한 2라운드 모델을 골랐습니다.",
          en: "A third round reached 0.79 GB, but accuracy fell to 80.8%, below the 85% bar. I chose the second-round model, which held 90.5%.",
        },
      },
      {
        title: { ko: "QAT를 시도한 뒤 PTQ를 선택했습니다", en: "PTQ, after trying QAT" },
        body: {
          ko: "양자화를 고려해 다시 학습하는 QAT의 정확도가 85.9%로, 학습 없이 변환하는 PTQ의 89.6%보다 낮았습니다.",
          en: "Quantization-aware training scored 85.9%, below the 89.6% of post-training quantization.",
        },
      },
    ],
    metrics: [
      { value: { ko: "86%", en: "86%" }, label: { ko: "모델 크기 감소", en: "smaller model" } },
      { value: { ko: "93.1%", en: "93.1%" }, label: { ko: "스마트폰에서 잰 정확도", en: "accuracy on the phone" } },
      { value: { ko: "6.2초", en: "6.2 sec" }, label: { ko: "응답 시간 중앙값", en: "median response time" } },
    ],
    charts: [
      {
        title: { ko: "스마트폰 응답 시간", en: "Response time on the phone" },
        note: { ko: "중앙값, 낮을수록 좋음", en: "Median, lower is better" },
        max: 12,
        rows: [
          { label: { ko: "경량화 전", en: "Before pruning" }, value: 11.91, shown: "11.9 s" },
          { label: { ko: "최종 모델", en: "Final model" }, value: 6.22, shown: "6.2 s", final: true },
        ],
      },
      {
        title: { ko: "스마트폰 정확도", en: "Accuracy on the phone" },
        note: { ko: "높을수록 좋음", en: "Higher is better" },
        max: 100,
        rows: [
          { label: { ko: "경량화 전", en: "Before pruning" }, value: 97.1, shown: "97.1%" },
          { label: { ko: "최종 모델", en: "Final model" }, value: 93.1, shown: "93.1%", final: true },
        ],
      },
    ],
    method: {
      ko: "Galaxy S24 Ultra의 GPU에서 테스트 102건으로 측정했습니다. 정확도는 함수 이름과 인자가 정답과 모두 일치한 비율입니다. ‘경량화 전’은 원본을 SFT한 뒤 INT4로 변환한 모델입니다. 라운드별 정확도는 테스트 1,015행으로 PC에서 잰 값입니다. 화면 속 14.0초는 모델을 세 번 호출한 전체 시간입니다.",
      en: "Measured on a Galaxy S24 Ultra GPU with 102 test cases. Accuracy is the share of calls whose function name and arguments all match. “Before pruning” is the original model after SFT and INT4 conversion. Accuracy by round was measured on a PC with 1,015 test rows. The 14.0 seconds in the screenshot covers three model calls.",
    },
    links: [
      { text: { ko: "GitHub 레포지토리", en: "GitHub repository" }, href: "https://github.com/winun1127/on-device-ai-term-project" },
    ],
  },
];

export const mainProjects = projects.filter((p) => !p.minor);
