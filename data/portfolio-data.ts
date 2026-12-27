// =============================================================================
// 포트폴리오 데이터 — 단일 소스 (Single Source of Truth)
// -----------------------------------------------------------------------------
// 이 파일 하나로 웹사이트 · 이력서 PDF · 포트폴리오 PDF 를 모두 구동합니다.
// ⚠️ 웹은 즉시 반영되지만, PDF(public/*.pdf)는 미리 생성된 정적 파일이라
//    수정 후 `pnpm pdf` 로 재생성해야 다운로드에 반영됩니다.
//
//  • 이미지는 `public/images/` 에 넣고 `/images/파일명` 형태로 적습니다.
//    (basePath 는 코드에서 자동으로 붙으므로 신경 쓰지 않아도 됩니다.)
//  • `images` 는 스크린샷(갤러리)이며, 웹에서 클릭하면 크게 볼 수 있습니다.
//  • 비율/사이즈가 제각각인 이미지도 자동으로 자연스럽게 배치됩니다.
// =============================================================================

export interface PersonalInfo {
  /** 한글 이름 */
  name: string;
  /** 영문 이름 */
  nameEn: string;
  /** 직함 (예: Software Engineer) */
  title: string;
  email: string;
  phone: string;
  location: string;
  github: string;
  linkedin: string;
  /** 소개/이력서 요약 문단 (배열의 각 원소가 한 문단) */
  summary: string[];
  /** 경력 시작 시점 (YYYY-MM) — 경력 기간 자동 계산에 사용 */
  experienceSince: string;
}

export interface Experience {
  company: string;
  position: string;
  location: string;
  department: string;
  period: string;
  description: string;
  responsibilities: string[];
}

export interface Project {
  /** 프로젝트명 */
  title: string;
  /** 소속/주최 (예: ㈜와이즈넛) — 태그로 표시 */
  org?: string;
  period: string;
  /** 한 줄 요약 */
  summary: string;
  /** 세부 성과 (각 항목은 "라벨: 내용" 또는 일반 문장) */
  highlights: string[];
  technologies: string[];
  /** 스크린샷/갤러리 이미지 (선택) */
  images?: string[];
  /** 서비스/소개 링크 (선택) */
  liveUrl?: string;
  /** GitHub 링크 (선택) */
  githubUrl?: string;
  /**
   * 포트폴리오 PDF(장표형) 이미지 (선택). 첫 장은 프로젝트 개요 장표에,
   * 나머지는 한 장씩 별도 장표로 크게 들어갑니다.
   * 지정하지 않으면 images 를 캡션 없이 사용하고, 둘 다 없으면 개요 장표만 글로 채웁니다.
   */
  deckShots?: DeckShot[];
}

export interface DeckShot {
  /** 이미지 경로 (/images/파일명) */
  src: string;
  /** 장표에 함께 표시할 설명 */
  caption: string;
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface TimelineEntry {
  title: string;
  subtitle: string;
  period: string;
  details: string[];
}

export interface Certificate {
  title: string;
  issuer: string;
  acquired: string;
}

export interface PortfolioData {
  personal: PersonalInfo;
  experiences: Experience[];
  projects: Project[];
  skillCategories: SkillCategory[];
  activities: TimelineEntry[];
  academicBackground: TimelineEntry[];
  certificates: Certificate[];
}

// ---------------------------------------------------------------------------
// 데이터
// ---------------------------------------------------------------------------

export const portfolioData: PortfolioData = {
  personal: {
    name: "강주형",
    nameEn: "KANG JOOHYEONG",
    title: "Software Engineer",
    email: "bles@kakao.com",
    phone: "010-2607-4948",
    location: "경기도 성남시",
    github: "https://github.com/gangjoohyeong",
    linkedin: "https://linkedin.com/in/gangjoohyeong",
    summary: [
      "RAG, 챗봇, AI 에이전트 제품을 개발해 왔으며, 최근에는 사내 개발과 업무 효율을 높이는 환경과 도구를 만드는 데 집중하고 있습니다.",
      "현재 맡고 있는 사내 AI Agent 플레이그라운드가 대표적인 프로젝트입니다. 연구소가 AI 에이전트를 직접 구성하고 검증해 사업부에 배포할 수 있도록, 온프레미스 Kubernetes 위에 앱 빌드·배포 엔진을 구축했습니다. 또한 개별 운영되던 사내 모델을 단일 게이트웨이로 통합해 키 발급과 모니터링을 붙였고, GPU 예약과 모델 API 키 관리는 MCP 서버로 구현해 Claude Code에서 바로 처리할 수 있게 했습니다.",
      "반복적인 일상 업무도 같은 방식으로 자동화했습니다. Jira 활동과 캘린더 회의 일정을 모아 업무 기록을 자동 등록하는 Claude Code 스킬을 만들어 사내에 배포했습니다. 새로운 AI 도구는 실무에 먼저 적용해 보고 팀에 공유하는 편입니다.",
      "이전에는 MCP 기반 에이전트 백엔드와 LangGraph를 활용한 RAG 빌더, NPU 어플라이언스용 RAG를 개발했고, 입사 초기에는 챗봇과 검색엔진 솔루션의 유지보수와 관리 도구 개발을 맡았습니다.",
    ],
    experienceSince: "2023-10",
  },

  experiences: [
    {
      company: "㈜와이즈넛",
      position: "대리",
      location: "경기도 성남시",
      department: "AI 혁신연구소 · 연구개발3팀",
      period: "2023.10 - 현재",
      description:
        "AI 에이전트, RAG, 챗봇 등 AI 도메인 기반 제품 엔진 및 관리도구 연구 개발",
      responsibilities: [
        "사내 플레이그라운드 개발 (k8s, Langflow, ArgoCD, LiteLLM, Langfuse, vLLM 등)",
        "업무 자동화 스킬 개발 (Claude Code, Agent Skills)",
        "NPU 어플라이언스 기반 RAG 구성",
        "MCP 기반 에이전트 개발 (FastMCP, vLLM)",
        "LangGraph 기반 RAG 빌더 개발",
        "사내 솔루션 통합 관리도구 개발",
        "AI 솔루션(챗봇, 검색엔진) 유지보수",
      ],
    },
  ],

  projects: [
    {
      title: "사내 플레이그라운드 개발",
      org: "㈜와이즈넛",
      period: "2026.01 - 운영 중",
      summary:
        "사내 연구소에서 AI Agent를 구성·검증하고 사업부에 배포하는 통합 환경 구축. 온프레미스 Kubernetes 클러스터를 GitOps로 운영하고 배포 엔진과 MCP 서버를 개발",
      highlights: [
        "배포 엔진 개발: buildkitd, Harbor, GitLab API, Kubernetes API를 묶어 런타임 이미지 빌드와 GitOps 배포를 처리하는 Playground Engine(FastAPI) 개발",
        "MCP 서버 개발: GPU 예약, 사내 모델 API 키 관리 등 플레이그라운드 기능을 Claude Code 등에서 쉽게 사용할 수 있도록 구성",
        "사내 모델 서빙 환경: vLLM으로 서빙하는 사내 모델(LLM, Embedding, Reranker)을 LiteLLM 게이트웨이로 통합하고 키 발급과 Langfuse 모니터링 적용",
        "AI 에이전트 배포 환경: Langflow 커스텀 및 사내 제품 노드 통합",
      ],
      deckShots: [
        {
          src: "/images/playground-main.png",
          caption:
            "메인 화면: 사내 제품 지식, 데모, 기술 검증 서비스를 카드로 모아 두고, 상단에서 모델 상태와 새 소식을 확인하는 포털",
        },
        {
          src: "/images/diagrams/playground-architecture.svg",
          caption:
            "전체 구성: 웹과 MCP 서버의 요청을 배포 엔진이 받아 이미지 빌드, 배포 설정 커밋, 시크릿 기록을 처리하면 ArgoCD가 Kubernetes에 반영. 사내 모델은 LiteLLM 게이트웨이로 묶어 제공",
        },
        {
          src: "/images/playground4.png",
          caption:
            "빌드·배포 구조: GitLab → buildkitd → Harbor로 이미지를 빌드하고, Engine API가 GitLab에 배포 설정을 올리면 ArgoCD가 Kubernetes에 반영",
        },
        {
          src: "/images/playground-engine.png",
          caption:
            "Playground 엔진 화면: 배포된 런타임의 실행 상태를 보고 재시작, 중지, 새 배포를 처리",
        },
        {
          src: "/images/playground5.png",
          caption:
            "모델 게이트웨이 구조: 요청을 LiteLLM이 키 검증과 사용 정책 적용 뒤 알맞은 vLLM 모델로 보내고, 사용 기록은 Langfuse에 저장",
        },
        {
          src: "/images/playground-model-status.png",
          caption:
            "모델 상태 화면: 게이트웨이와 사내 모델(Chat, Embedding, Rerank)의 최근 30일 가용률과 느림·중단 기록을 1분마다 갱신해 표시",
        },
        {
          src: "/images/playground-monitoring.png",
          caption:
            "모델 모니터링 화면: 사내 모델의 API 요청과 토큰 사용량을 계정, 모델, 조직별로 집계",
        },
        {
          src: "/images/playground-wanut.png",
          caption:
            "와넛 화면: 플레이그라운드 사용 방법, 새 소식, 빈 GPU와 내 예약을 대화로 찾아 주는 도우미. GPU 예약과 API 키 발급은 사용자가 확인 버튼을 눌러야 실행",
        },
        {
          src: "/images/playground-wanut-admin.png",
          caption:
            "와넛 관리 화면: 최근 30일 질문 수, 성공률, 첫 글자까지 걸린 시간과 질문마다 쓴 도구(서비스 목록, 모델 상태, 빈 GPU 등)를 집계",
        },
      ],
      technologies: [
        "Kubernetes",
        "ArgoCD",
        "Helm",
        "Vault",
        "vLLM",
        "LiteLLM",
        "Langfuse",
        "Langflow",
        "Prometheus",
        "Rook-Ceph",
        "Buildkit",
        "Harbor",
        "FastAPI",
        "MCP",
      ],
      images: [
        "/images/playground-main.png",
        "/images/diagrams/playground-architecture.svg",
        "/images/playground4.png",
        "/images/playground-engine.png",
        "/images/playground5.png",
        "/images/playground-model-status.png",
        "/images/playground-monitoring.png",
        "/images/playground-wanut.png",
        "/images/playground-wanut-admin.png",
      ],
    },
    {
      title: "업무 자동화 스킬 개발",
      org: "㈜와이즈넛",
      period: "2026.06 - 2026.11",
      summary:
        "사내 PMS(업무 기록), Jira, Confluence 업무를 Claude Code에서 한국어 요청으로 처리하는 스킬과 CLI 개발 및 사내 배포",
      highlights: [
        "업무 기록 자동화: Jira worklog와 이슈 타임스탬프, Google Calendar 회의 일정으로 날짜별 업무를 귀속해 PMS 등록 초안을 만들고, 평일 아침 스케줄 작업으로 누락분 자동 기록",
      ],
      deckShots: [
        {
          src: "/images/work-automation-run.jpg",
          caption:
            "실행 결과: 평일 아침 스케줄 작업이 근무일정을 판정하고 밀린 사흘 치 업무를 PMS에 등록한 뒤 완료 처리",
        },
        {
          src: "/images/diagrams/work-automation.svg",
          caption:
            "업무 기록 흐름: 근무일을 먼저 판정하고 Jira 활동과 회의 일정을 날짜별로 귀속해 PMS에 등록하고 완료 처리",
        },
        {
          src: "/images/work-automation-pms.jpg",
          caption:
            "PMS 등록 결과: 위는 12월 평일별 등록현황, 아래는 12-10 일일 업무가 등록되고 수행완료 처리된 상태",
        },
      ],
      technologies: [
        "Claude Code",
        "Agent Skills",
        "Node.js",
        "Python",
        "Jira",
        "Atlassian MCP",
        "Google Calendar",
      ],
      images: [
        "/images/work-automation-run.jpg",
        "/images/diagrams/work-automation.svg",
        "/images/work-automation-pms.jpg",
      ],
    },
    {
      title: "NPU 어플라이언스 기반 RAG 구성",
      org: "㈜와이즈넛",
      period: "2026.02 - 2026.04",
      summary:
        "FuriosaAI NPU(RNGD)에서 실행한 LLM과 사내 검색엔진(SF-1)을 연결해, 지자체 민원 상담 문서를 근거로 질문에 답하는 RAG 시스템 구축",
      highlights: [
        "질문을 검색어로 변환: 사용자의 자연어 질문을 LLM이 검색엔진용 질의로 바꾸고, 동의어와 날짜 조건도 함께 넣어 검색에서 빠지는 문서를 줄임",
        "검색용 요약 문서 준비: 원문에서 HTML을 걷어내고 긴 문서는 LLM으로 200자 이내로 요약해 검색용으로 따로 저장. 연락처나 조직도처럼 요약하면 필요한 정보가 사라지는 문서는 원문을 그대로 유지",
        "요약으로 검색하고 답변 생성: 검색과 답변에는 짧은 요약문을 써서, 모델이 한 번에 읽을 수 있는 분량(4,096 토큰) 안에 상위 문서 3건을 넣어 답변 생성",
        "원문으로 근거 제시: 검색된 요약문과 연결된 원문을 문서 ID로 한 번에 다시 찾아, 화면에는 읽기 쉬운 원문 근거 문서 10건을 함께 표시",
      ],
      deckShots: [
        {
          src: "/images/npu-answer.jpg",
          caption:
            "답변 화면: 질문에 대한 답변을 정리해 보여 주고, 오른쪽에 검색된 원문 근거 문서 10건을 함께 표시 (익명화한 시연 데이터)",
        },
        {
          src: "/images/diagrams/npu-rag.svg",
          caption:
            "처리 흐름: 질문을 검색 질의로 바꿔 요약 문서를 찾고, 원문을 문서 ID로 한 번에 조회한 뒤 NPU에서 실행한 LLM이 답변을 스트리밍",
        },
      ],
      technologies: ["FuriosaAI RNGD", "SF-1", "RAG", "LLM", "Python"],
      images: ["/images/npu-answer.jpg", "/images/diagrams/npu-rag.svg"],
    },
    {
      title: "MCP 기반 에이전트 개발",
      org: "㈜와이즈넛",
      period: "2025.07 - 2025.12",
      summary:
        "LLM이 여러 MCP 서버의 도구를 직접 골라 호출(Tool calling)하며, 여러 번 주고받는 대화에 답하도록 하는 에이전트 백엔드 개발",
      highlights: [
        "MCP 서버 연결: 같은 서버 안에서 실행하는 MCP 서버와 원격 MCP 서버를 설정 파일 하나로 함께 연결하고, 각 서버의 도구 목록을 LLM이 호출할 수 있는 형식으로 변환. 사내 검색엔진, n8n 등 연동",
        "Tool calling 루프와 진행 표시: LLM이 필요한 도구를 골라 호출(Tool calling)하면 실행 결과를 다시 LLM에 넘기는 과정을 답이 나올 때까지 반복하고, 각 단계(추론, 도구 호출, 실행 결과, 최종 답변)를 화면에 실시간으로 표시",
        "긴 대화 처리: 이전 대화는 답변을 지연시키지 않도록 따로 미리 요약해 두고, 대화가 모델이 한 번에 읽을 수 있는 분량을 넘으면 나눠서 요약한 뒤 다시 요청해 대화가 끊기지 않게 함",
        "여러 LLM을 같은 방식으로 호출: Azure OpenAI와 사내 서버에서 실행하는 오픈소스 32B 기반 파인튜닝 모델을 요청마다 골라 같은 API로 호출",
      ],
      deckShots: [
        {
          src: "/images/lloa1.png",
          caption:
            "대화 화면: 에이전트가 추론 과정을 단계별로 보여 주며 사내 검색엔진 도구를 골라 호출하는 모습",
        },
        {
          src: "/images/diagrams/mcp-agent.svg",
          caption:
            "에이전트 구조: MCP 도구 목록을 LLM 호출 형식으로 바꿔 넘기고, LLM이 고른 도구를 MCP 클라이언트로 실행해 결과를 다시 넘기는 과정을 답이 나올 때까지 반복",
        },
        {
          src: "/images/lloa2.png",
          caption: "최종 답변: 도구 실행 결과를 바탕으로 절차를 정리해 답변",
        },
      ],
      technologies: [
        "Python",
        "FastAPI",
        "FastMCP",
        "OpenAI SDK",
        "vLLM",
        "MCP",
        "SSE",
        "Docker",
      ],
      images: [
        "/images/lloa1.png",
        "/images/diagrams/mcp-agent.svg",
        "/images/lloa2.png",
      ],
      liveUrl: "https://www.wisenut.com/sub/AIAgent/Llm.php",
    },
    {
      title: "LangGraph 기반 RAG 빌더 개발",
      org: "㈜와이즈넛",
      period: "2025.02 - 2025.06",
      summary:
        "검색엔진, 모델 서버 같은 RAG 구성 요소를 블록처럼 이어 붙여, 사용자가 원하는 RAG 처리 흐름(워크플로우)을 직접 만들고 실행할 수 있는 빌더 개발",
      highlights: [
        "워크플로우 실행 엔진: 화면에서 만든 워크플로우 정의를 LangGraph 그래프로 바꿔 실행. 블록 하나가 외부 API 하나를 호출하고, 앞 블록의 결과를 다음 블록 요청에 자동으로 넘김",
        "실행 과정 실시간 표시: 블록이 외부 API 응답을 기다리는 동안 다른 요청 처리가 멈추지 않도록 비동기로 바꾸고, 블록 하나가 끝날 때마다 결과를 화면에 바로 표시",
        "시각적 편집 화면: 블록을 끌어다 연결하는 편집 화면(Vueflow)과 백엔드 연동",
      ],
      deckShots: [
        {
          src: "/images/workflow1.png",
          caption:
            "워크플로우 편집 화면: 시작과 끝 사이에 API 호출 블록과 조건 블록을 이어 붙이고, 블록마다 실행 결과를 바로 확인",
        },
        {
          src: "/images/diagrams/rag-builder.svg",
          caption:
            "실행 구조: 편집 화면에서 저장한 워크플로우를 LangGraph 그래프로 바꿔 블록 단위로 실행하고, 블록마다 결과를 SSE로 화면에 전송",
        },
      ],
      technologies: [
        "Python",
        "FastAPI",
        "LangGraph",
        "aiohttp",
        "SQLAlchemy",
        "SSE",
        "TypeScript",
        "Nuxt.js",
        "Vueflow",
      ],
      images: ["/images/workflow1.png", "/images/diagrams/rag-builder.svg"],
    },
    {
      title: "사내 솔루션 관리도구 개발",
      org: "㈜와이즈넛",
      period: "2024.07 - 2025.12",
      summary: "다양한 AI 솔루션(RAG, 챗봇 등)을 통합 관리하는 시스템 개발",
      highlights: [
        "RAG 관리도구 백엔드: 다중 DB 벤더(MySQL, Oracle, PostgreSQL 등) 지원",
        "통합 관리도구: Spring Boot 인증 모듈 및 React/Next.js 기반 통합 화면",
        "DevOps: 사내 IDC 서버 및 GitLab CI 기반 CI/CD 구성",
      ],
      technologies: [
        "Java",
        "Spring Boot",
        "JPA",
        "Nuxt.js",
        "React",
        "Next.js",
        "GitLab CI",
      ],
      liveUrl: "https://www.wisenut.com/sub/rag/irag.php",
    },
    {
      title: "AI 솔루션 유지보수 (챗봇, 검색엔진)",
      org: "㈜와이즈넛",
      period: "2023.10 - 2024.07",
      summary: "기존 납품된 AI 솔루션의 안정적인 운영 지원 및 커스터마이징",
      highlights: [
        "이슈 처리 및 커스텀: 고객사 요청사항 반영 및 엔진 최적화",
        "관리도구 개발: 레거시 웹 관리도구 관리 및 커스텀",
      ],
      technologies: [
        "Java",
        "Spring Boot",
        "JSP",
        "Thymeleaf",
        "Python",
        "transformers",
      ],
      liveUrl: "https://www.wisenut.com/sub/ai/chatBot.php",
    },
    {
      title: "검색형 인공지능 개발 프로젝트 (howcan.ai)",
      org: "부스트캠프 AI Tech 5기",
      period: "2023",
      summary: "부스트캠프 AI Tech 5기 최종 프로젝트",
      highlights: [
        "검색형 AI: 할루시네이션 최소화를 위한 RAG 기반 Q&A 서비스",
        "모델 서빙 및 백엔드: FastAPI/Transformers 기반 서빙 서버 구축",
        "데이터셋 구축: Polyglot-ko, koBART 기반 파인튜닝 데이터 구성",
      ],
      deckShots: [
        {
          src: "/images/howcanai_flow.png",
          caption:
            "서비스 흐름도: 질문 의도를 분류하고 검색한 상위 문서를 요약해, 답변과 참고 문서, 연관 검색어를 함께 생성",
        },
        {
          src: "/images/howcanai1.png",
          caption: "웹 화면: 질문 입력창과 추천 질문, 이전 대화 기록",
        },
        {
          src: "/images/howcanai2.png",
          caption:
            "모바일 화면: 답변과 출처 링크, 이어서 물어볼 추천 질문을 함께 표시",
        },
      ],
      technologies: ["FastAPI", "SQLAlchemy", "PostgreSQL", "OpenAI"],
      images: [
        "/images/howcanai_flow.png",
        "/images/howcanai1.png",
        "/images/howcanai2.png",
      ],
      githubUrl:
        "https://github.com/boostcampaitech5/level3_recsys_finalproject-recsys-11",
    },
  ],

  skillCategories: [
    {
      category: "Backend & DB",
      skills: [
        "Python (FastAPI)",
        "Java (Spring Boot)",
        "PostgreSQL",
        "SQLAlchemy",
        "JPA",
      ],
    },
    {
      category: "MLOps",
      skills: ["vLLM", "LiteLLM", "Langfuse", "Langflow"],
    },
    {
      category: "Infrastructure",
      skills: [
        "Kubernetes",
        "ArgoCD",
        "Helm",
        "Vault",
        "Prometheus",
        "Linux",
        "Git",
        "Docker",
        "GitLab Runner",
      ],
    },
    {
      category: "Tools & Others",
      skills: ["Claude Code", "Jira", "Confluence", "VS Code", "IntelliJ IDEA"],
    },
  ],

  activities: [
    {
      title: "부스트캠프 AI Tech",
      subtitle: "부스트캠프 AI Tech 5기 (수료)",
      period: "2023",
      details: ["네이버 커넥트재단 주관", "RecSys(추천 시스템) 트랙"],
    },
    {
      title: "2022 데이터 크리에이터 캠프",
      subtitle: "우수상 수상",
      period: "2022",
      details: [
        "한국지능정보사회진흥원 주관",
        "다중 이미지 분류 딥러닝 해커톤",
      ],
    },
    {
      title: "제7기 대학생 통계교육 재능기부단",
      subtitle: "통계청 통계교육원",
      period: "2021.12",
      details: ["통계 관련 교육 봉사 활동 수료"],
    },
  ],

  academicBackground: [
    {
      title: "동국대학교",
      subtitle: "통계학과 & 데이터사이언스소프트웨어연계전공 (편입학, 졸업)",
      period: "2021 - 2023",
      details: ["GPA: 3.9 / 4.5", "4학년 졸업"],
    },
    {
      title: "안양대학교",
      subtitle: "소프트웨어전공 (중퇴)",
      period: "2017 - 2021",
      details: ["GPA: 4.02 / 4.5", "2학년 수료"],
    },
  ],

  certificates: [
    { title: "정보처리기사", issuer: "한국산업인력공단", acquired: "2024.09" },
    {
      title: "빅데이터분석기사",
      issuer: "한국데이터산업진흥원",
      acquired: "2022.07",
    },
    {
      title: "SQL 개발자 (SQLD)",
      issuer: "한국데이터산업진흥원",
      acquired: "2021.12",
    },
    {
      title: "데이터분석 준전문가 (ADsP)",
      issuer: "한국데이터산업진흥원",
      acquired: "2021.09",
    },
  ],
};
