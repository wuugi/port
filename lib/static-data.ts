import type { CareerItem, Project, SkillItem, PersonInfo, CompanyKey } from "./types";

export const personInfo: PersonInfo = {
  name: "김현욱",
  nameEn: "Kim Hyun Uk",
  title: "GTM Engineer",
  email: "hyunuk1245@naver.com",
  phone: "010-2515-5238",
  // Authored in Notion (About page, revised by the author 2026-12-26). Paragraphs are split on a blank line.
  intro:
    "고객과 현업의 문제를 데이터로 정의하고, 해결책을 만들어 실제 업무에 정착시켰습니다. 채용, 세무, HR SaaS로 산업이 바뀌어도 업무를 빠르게 파악해 성과를 냈습니다.\n\n" +
    "현재는 flex의 GTM Engineer로 영업 조직이 매일 사용하는 CRM인 Day AI의 룰과 온톨로지·하네스를 설계하고 있습니다. 영업 기준과 최신 자료가 기본 적용되도록 설정하고, 구성원을 설득해 실제 업무에 적용했습니다. 적용 후 1개월간 RD 이후 계약 전환율(RD to close)은 10%p 개선됐습니다. AI 상담 답변 검수 에이전트는 Claude Code로 구축해 사람 검수와 병행하며 비교한 뒤 업무에 적용했고, 사람 검수보다 오판단이 20% 적었습니다.\n\n" +
    "삼쩜삼에서는 서비스 오인지 이슈의 원인을 확인해 관련 문의를 95% 줄였습니다. 부양가족 오신고 안내 자동화는 기획부터 전체 코드 작성까지 직접 진행해 재정 리스크를 약 10억 원 줄였습니다.\n\n" +
    "개인 프로젝트로 타사 재직자의 월간 보고 업무를 단계별로 나누고 Claude Code로 대시보드를 만들었습니다. 실제 업무에서 측정한 작업 시간은 전월보다 50% 줄었고, 데이터 정확도는 100%를 유지했습니다.",
  education: "경희대학교 지리학/언론정보학",
  educationPeriod: "2014.03 - 2020.02",
  certifications: ["SQLD (23.12.15)"],
  languages: ["영어 일상 회화 가능", "OPIc IH (2026.09)"],
  profileImage: "/profile.png",
  en: {
    title: "GTM Engineer",
    intro:
      "I use data to define problems for customers and business teams, build solutions and get them into everyday use. Across recruiting, tax and HR SaaS, I learned each business quickly and delivered results.\n\n" +
      "As a GTM Engineer at flex, I design the rules, ontology and harness for Day AI, the CRM the sales team uses every day. Sales standards and current materials now apply by default, and I brought the team on board to use them. In the month after rollout, conversion from Relationship Development to close improved by 10 percentage points. I also built a review agent for AI support answers with Claude Code and ran it alongside human review before moving the work over. It made 20% fewer misjudgements than human review.\n\n" +
      "At Jobis & Villains (Samjeomsam), I found the cause of a service misunderstanding and cut related inquiries by 95%. I also handled automated notices for incorrect dependent claims from planning through writing all of the code, reducing financial risk by about KRW 1B.\n\n" +
      "As a personal project, I broke down the monthly reporting work of someone at another company and built a dashboard with Claude Code. Working time measured in real use fell by 50% from the previous month, and data accuracy stayed at 100%.",
    education: "Kyung Hee University, Geography / Journalism & Communications",
    certifications: ["SQLD (Dec 15, 2023)"],
    languages: ["Conversational English", "OPIc IH (Sep 2026)"],
  },
};

export const careerData: CareerItem[] = [
  {
    company: "마이다스인",
    companyKey: "midas",
    period: "2021.1 – 2023.5",
    tasks: [
      "웹 신규 서비스 전략 기획",
      "VOC 기반 서비스 개선안 기획",
      "고객 지원 자동화 플로우 개선",
      "시나리오봇 응대율 개선 프로젝트 진행",
      "데이터 분석 기반 응대 프로세스 개선",
    ],
    en: {
      tasks: [
        "New web service strategy planning",
        "Service improvement planning based on VOC",
        "Customer support automation flow improvement",
        "Chatbot response rate improvement project",
        "Response process improvement based on data analysis",
      ],
    },
  },
  {
    company: "자비스앤빌런즈 (삼쩜삼)",
    companyKey: "jarvis",
    period: "2023.6 – 2025.8",
    tasks: [
      "서비스 모니터링 (서비스 이용, 신청, 세무신고)",
      "운영 정책 수립 및 관리",
      "서비스 이슈 발생 대응 / 쿼리 빌드를 통한 이슈 대상자 직접 추출 및 처리 방향 결정",
      "고객향 메시지 내용 기획 (알림톡, 서비스 내 문구)",
      "서비스 만족도 조사 데이터 대시보드 기획 및 제작 (R 활용 코딩)",
      "고객 페인 포인트 서비스 개선안 기획",
      "SQL 활용 서비스 모니터링 대시보드 생성",
      "서비스 오픈 및 클렌징 담당",
      "CX 외주 업체 대상 신규 서비스 흐름·대응 방안 교육",
    ],
    en: {
      tasks: [
        "Service monitoring (usage, applications, tax filing)",
        "Setting and managing operational policy",
        "Service issue response / extracting affected users via query build and determining resolution direction",
        "Customer-facing message planning (KakaoTalk notifications, in-service copy)",
        "Service satisfaction survey dashboard planning and development (R coding)",
        "Customer pain point–driven service improvement planning",
        "SQL-based service monitoring dashboard creation",
        "Service launch and data cleansing",
        "Training the outsourced CX vendor on new service flows and how to respond",
      ],
    },
  },
  {
    company: "플렉스",
    companyKey: "flex",
    role: "Customer Experience Manager",
    period: "2026.1 – 2026.10",
    tasks: [
      "CRM 전체 개편 및 관리",
      "요금제 개편 전환 로직 설계 및 고객 안내 프로세스 기획·운영",
      "리드 메시지 분기 체계 설계 및 담당 AM 자동 지정 로직 구축",
      "운영 정책 설계",
      "백오피스 기능 기획 및 설계",
      "서비스 운영 효율화 / 자동화 작업",
      "서비스 모니터링, 고객 현황 대시보드 기획 및 구축",
      "고객 경험 개선 액션 진행",
      "서비스 관련 고객 문의 대응",
    ],
    en: {
      tasks: [
        "Full CRM overhaul and management",
        "Pricing-plan migration logic design; customer notice process planning and operation",
        "Lead message routing design, with the owning AM assigned automatically",
        "Operational policy design",
        "Back-office feature planning and design",
        "Service operations efficiency and automation",
        "Service monitoring and customer status dashboard planning and development",
        "Customer experience improvement initiatives",
        "Handling customer inquiries related to the service",
      ],
    },
  },
  {
    company: "플렉스",
    companyKey: "flex",
    role: "GTM Engineer",
    period: "2026.11",
    tasks: [
      "Day AI 기반 영업 Enablement 룰 설계",
      "CRM 데이터 싱크 및 관리 체계 구축",
      "Day AI 내 GTM Brain 학습·활용 구조 설계",
      "Day AI 온톨로지·하네스 설계",
      "영업 활동 학습 룰 설계",
    ],
    en: {
      tasks: [
        "Designing sales enablement rules on Day AI",
        "Setting up CRM data sync and its management",
        "Designing how GTM Brain learns and is used within Day AI",
        "Designing the Day AI ontology and harness",
        "Designing rules for learning from sales activity",
      ],
    },
  },
];

export const projectsData: Project[] = [
  // FLEX
  {
    id: "proj-flex-5",
    title: "Day AI 영업 룰·온톨로지 설계",
    company: "flex",
    period: "2026.11",
    summary:
      "구성원마다 영업 자료와 기준이 달라 고객 안내가 일치하지 않았습니다. 기준이 되는 자료와 데이터베이스의 연결 구조를 온톨로지로 정리하고, 이전 자료 대신 최신 자료와 정해진 영업 기준이 기본 적용되도록 룰을 설계했습니다.",
    role: "룰 기획·설계 단독 담당, 세일즈·DA 팀 협의",
    result: "적용 후 1개월간 RD to close 전환율 10%p 개선, 영업 기준과 견적 조건 기본 적용",
    tags: ["프로젝트 개선"],
    background: "영업에 활용하는 소개서, 산업별 전략, 컨택 메시지가 구성원마다 모두 달랐습니다.",
    problem:
      "구성원마다 안내 내용과 견적 기준이 달라 고객에게 같은 기준으로 설명하기 어려웠습니다. 특정 구성원의 성과가 팀 전체에 학습되지 못했습니다.",
    process: [
      "업무 현황 파악 — 컨설턴트 업무 현황을 파악해 문제점 구체화. 자료 업데이트 미파악, 산업 조사 시 다른 자료 활용, 기존 전략에 대한 매몰 문제 확인. 신규 메시지가 팀에 충분히 공유되지 않음을 확인",
      "필요 사항 구체화, 온톨로지 구조화 — 가이드를 통한 필수 메시지 추가, outdated 데이터 입력 제한, 회사 전략 메시지 자동 입력과 산업별 주요 메시지 관리, objection 관리 메시지. 데이터베이스별 연결·참조 구조와 필수 데이터베이스의 연결성, 확장성 파악",
      "테스트 및 적용 — Day ai, Claude Code, Notion·Slack MCP 등으로 기존 자료 취합 방안 구축. 데이터 적재와 자동 업데이트 프로세스 드라이런 테스트: 업데이트 자료, 슬랙 메시지, 노션 데이터베이스 업데이트, Day ai 딜 전환 성공 시 메시지 학습 확인. 자동 업데이트 및 판정 기준 설정. 정본 데이터 활용 룰 테스트 및 적용: outdate 자료 입력 불가, 산업별 전략 제안과 고객 니즈별 공통 메시지 전달",
      "팀 설득과 정착 — 자유도가 줄어든다는 의견에 실제 문제 사례와 건수를 공유하고, 룰이 필요한 이유를 설명해 합의. 영업 조직이 매일 사용하는 CRM인 Day AI에 적용",
    ],
    fullResult:
      "온톨로지 설계로 영업 전략과 자산을 통일했습니다. objection 대응과 제품 기능 질문에 동일한 기준 구조를 설정했습니다. 자동 학습 구조로 자료를 최신 상태로 유지합니다. 제품별 가격 정보, 견적서 양식 등의 파편화 문제를 해결해 영업 활동 효율성을 높였습니다. outdated 데이터를 사용하지 않고 주요 회사 전략에 맞춰 영업을 준비해, 적용 후 1개월간 RD to close 전환율이 10%p 개선됐습니다. 오안내로 고객 신뢰가 떨어지는 문제는 0건으로 줄었습니다.",
    notionUrl: "https://app.notion.com/p/4268937a33b180c78519c7c2afd57307",
    en: {
      title: "Day AI Sales Rules and Ontology",
      summary:
        "Sales materials and standards differed by member, so customers heard inconsistent answers. I organized the reference materials and database links into an ontology and designed rules so that current materials and agreed standards apply by default.",
      role: "Sole owner of rule planning and design, working with the sales and DA teams",
      result: "RD-to-close conversion improved by 10 percentage points in the month after rollout; sales standards and quote conditions applied by default",
      tags: ["Project Improvement"],
      background: "Intro decks, industry strategies and contact messages used in sales differed from person to person.",
      problem:
        "Each member used different messages and quote standards, so customers did not get consistent answers. What worked for one member was not learned by the rest of the team.",
      process: [
        "Understanding current work — Looked at how consultants worked to pin down the problems. Found missed material updates, different sources used for industry research, and people sticking with existing strategies. Found new messages were not shared well enough across the team",
        "Requirements and ontology structure — Required messages added through guides, outdated data blocked from input, company strategy messages filled in automatically, key messages managed by industry, objection-handling messages. Mapped how the databases link and reference each other, and which are required, connected and extensible",
        "Testing and rollout — Built a way to gather existing materials with Day ai, Claude Code and Notion and Slack MCP. Dry-ran data loading and the automatic update process. Checked updated materials, Slack messages and Notion database updates, and whether messages from deals won in Day ai were learned. Set rules for automatic updates and judgement. Tested and applied the rules around canonical data. Outdated material cannot be entered. It suggests strategy by industry and sends common messages by customer need",
        "Getting the team on board — Some felt the rules reduced their freedom. Shared actual cases and how often they happened, explained why the rules were needed, and reached agreement. Applied them in Day AI, the CRM the sales team uses every day",
      ],
      fullResult:
        "The ontology unified sales strategy and sales materials. Objection handling and product feature questions now follow one set of criteria. Materials stay current through automatic learning. Product pricing and quote templates are no longer scattered, which made sales work more efficient. With no outdated data in use and sales prepared around the company's main strategy, RD-to-close conversion improved by 10 percentage points in the month after rollout. Cases where wrong information hurt customer trust fell to 0.",
    },
  },
  {
    id: "proj-flex-3",
    title: "고객사 대상 설문 발송 툴 기획 및 개발",
    company: "flex",
    period: "2026.08",
    summary:
      "고객이 법인명을 잘못 입력하면 설문 응답을 고객사와 맞출 수 없었습니다. 법인명·담당자·이메일·내부 ID를 담은 프리필 링크로 응답이 고객사와 자동 매칭되게 해, 응답 매핑을 100% 자동화했습니다.",
    role: "프로세스 기획 및 프로덕트 개발",
    result: "고객사 설문 응답 매핑 100% 자동화, 외부 메일 발송 CRM 툴 의존도 제거",
    tags: ["프로세스 기획", "개발"],
    background: "고객 만족도 설문을 진행하기로 했고, 다른 부서의 요청으로 시작한 프로젝트입니다.",
    problem:
      "서비스와 담당자마다 설문지 구성이 달라 데이터를 하나로 맞추기 어려웠습니다. 응답자의 소속 법인은 사람이 직접 매칭했는데, 법인명이 없거나 오탈자가 있으면 매칭할 수 없는 응답이 생겼습니다. 메일침프로 발송해 마케팅 수신을 거부한 고객에게는 정보성 설문도 보낼 수 없었고, 마케팅 발송 데이터와 설문 발송 데이터가 섞였습니다.",
    process: [
      "문제점 정의 — 데이터 매핑 문제가 어디서 생기는지 파악. 리소스 문제뿐 아니라, 고객이 응답한 건의 데이터 파악이 사실상 불가능함을 확인",
      "대안 비교 — 구글 폼 프리필은 보안 검토가 필요 없고 API를 자유롭게 활용할 수 있지만, 발송 주체별 링크가 필요하고 응답자가 프리필 값을 수정할 수 있음. 서드파티 솔루션은 ID를 링크에 숨길 수 있지만, 보안 검토와 추가 비용이 필요",
      "구글 폼 결정, 초기 플로우 구현 — 보안 검토 지연과 API 제약을 피하려고 구글 폼 선택. 설문 링크를 넣으면 프리필 문항 ID를 추출하고 입력값으로 링크를 만드는 사이트 기획. 설문 생성과 메일 발송을 한 사이트에 구현",
      "기술 구현 — Claude Code로 설계를 논의하고 사이트 구현. Apps Script, Activepieces, Agent Skill 연동. 로컬 테스트 후 사내 배포 솔루션으로 웹 배포",
      "부서별 프로토타입 공유, 요구사항 반영 — 사용 부서에 가이드 문서를 공유하고 전체 사용 과정을 시연해 의견 수렴. 이미지 삽입, 이미지 내 링크, 구글 메일 발송 주체 변경 기능 추가",
      "최종 수정 후 배포 — 요구사항 반영, 가독성 개선. 내부 서버에서 테스트한 뒤 사내 서버에 배포",
    ],
    fullResult:
      "수작업 매핑을 없애고 응답 매핑을 100% 자동화했습니다. CRM 툴 대신 자체 발송으로 전환해 마케팅 메시지와 겹쳐 메일이 차단되던 문제를 해결했고, 마케팅 수신 동의와 관계없이 설문을 보낼 수 있습니다. 설문 결과를 통합 DB에 모아, 고객사별 통합 상태를 확인하는 데이터 프로젝트의 기반을 마련했습니다.",
    notionUrl: "https://app.notion.com/p/3ca8937a33b1806d9995d0ea5bfdcb06",
    en: {
      title: "Customer Survey Delivery Tool",
      summary:
        "Mistyped company names left survey responses unmatched. A pre-filled link carrying company, contact, email and internal ID now matches each response automatically, so mapping is fully automated.",
      role: "Process design and product development",
      result: "Survey response mapping fully automated; no longer dependent on an external CRM mailing tool",
      tags: ["Process Design", "Development"],
      background: "The company decided to run a customer satisfaction survey. The work started as a request from another team.",
      problem:
        "Each service and owner used a different survey form, so the data was hard to combine. Respondents' companies were matched by hand, and a blank or misspelled company name meant the response could not be matched. Surveys went out through Mailchimp. Customers who had opted out of marketing could not get even an informational survey, and survey sends were mixed in with marketing send data.",
      process: [
        "Defining the problem — Found where the mapping problem came from. Beyond the manual effort, it was effectively impossible to make sense of the response data",
        "Comparing options — Google Forms pre-fill needs no security review and allows open API use, but needs one link per sender and lets respondents edit pre-filled values. A third-party tool can hide IDs in the link, but needs a security review and costs extra",
        "Choosing Google Forms, first flow — Chose Google Forms to avoid security-review delays and API limits. Planned a site that takes a survey link, extracts the pre-fill field IDs and builds links from the inputs. Survey creation and mail sending sit on one site",
        "Building it — Designed and built the site with Claude Code. Connected Apps Script, Activepieces and an Agent Skill. Tested locally, then deployed on the internal hosting service",
        "Team prototypes and requests — Shared a user guide with each team, walked through the whole flow and collected feedback. Added images, links inside images and a switchable Gmail sender",
        "Final changes and release — Applied the requests and improved readability. Tested on an internal server, then released",
      ],
      fullResult:
        "Manual mapping is gone and response mapping is fully automated. Sending in-house instead of through the CRM tool ended the blocks caused by overlap with marketing mail. Surveys now reach customers regardless of marketing consent. Results are collected in one database, ready for a data project that looks at each customer's overall status.",
    },
  },
  {
    id: "proj-flex-1",
    title: "요금제 전환 프로젝트",
    company: "flex",
    period: "2026.04 – 2026.07",
    summary:
      "기능 중심 요금 체계를 요금제 형태로 바꾸는 개편에서 요금제 분류, 요금 적용 로직과 전환 작업, 고객 안내·대응 프로세스를 맡았습니다.",
    role: "전환 PM: 엣지 케이스 대응, 기술 검토, 전체 일정 담당 / 고객 안내 프로세스 기획·운영 (금액 설정은 회계 결정)",
    result: "NDR 증가, 이탈율 10% 이하 유지, 선납금 약 0.5억 원 확보",
    tags: ["비즈니스 액션"],
    background:
      "비즈니스 목표를 위해 요금 인상이 필요했고, 단순 인상이 아니라 기능 중심에서 요금제 형태로 요금 체계를 바꾸기로 했습니다.",
    problem:
      "서비스 런칭 후 첫 대규모 과금 변화라 고객이 크게 체감할 수 있었고, 사용하지 않는 기능에 요금을 낸다는 부정적인 인식이 생길 수 있었습니다. 상위 요금제 기능을 사용하던 고객은 결제 금액이 크게 올랐습니다. 고객에게 미리 안내하는 기준 프로세스도 없었습니다.",
    process: [
      "요금제 종류·변경 시점 파악, 부서별 일정 조율 — 요금제별 제공 기능 확인. 고객 안내 프로세스를 만들기 위해 변경 시점 파악",
      "엣지 케이스 체크 — 유효 계약, 파트너 서비스처럼 기존 정책을 유지하면 문제가 발생할 수 있는 케이스 정리. 비즈니스 목표와 고객 경험 사이에서 케이스별 적용 로직 결정",
      "고객 안내 프로세스 결정 — 안내 일정, 방법, 메시지 설정. 이용 약관 변경 안내 메일 작성·발송. 메일 문의 회신 프로세스, 안내 내부 정책, 기본 안내 워크플로우 설정",
      "데이터 연동·대시보드 협업 요청 — 요금제 전환 정보 확인과 안내 자동화를 위해 DA팀에 데이터 연동 요청. 전체 시뮬레이션 데이터 검증용 대시보드 제작을 요청하고 검증",
      "연간 계약 프로세스 설정 — AM이 담당하지 않는 SMB 고객 대상 연간 계약 프로세스 구축. 계약서·견적서 생성 자동화. 이탈 위험 고객 협상 리드",
      "고객사 협상 — 고객사 10곳 이상의 팀장급·대표와 직접 협상. 서비스에는 만족하지만 예산이 정해져 정가 계약이 어려운 고객사에는 6개월 할인 후 1년 정상가의 18개월 계약을 제안해 체결",
      "이상 데이터 확인 — Pipedrive에는 등록됐지만 계약 관리 어드민에는 누락된 계약을 로직으로 찾아 일괄 반영. 전환 후 금액이 잘못 들어간 고객을 Metabase로 찾아 일괄 처리",
    ],
    fullResult:
      "레거시 코드 때문에 전환 중 생긴 문제들을 엣지 케이스별로 직접 검토하고 변경 로직을 확정했습니다. 약관 변경을 미리 안내한 뒤 요금제 전환을 마쳤고, NDR은 증가했습니다. 이탈 위험 고객을 연간 계약으로 전환해 선납금 약 0.5억 원을 확보했고, 이탈율은 10% 이하로 유지했습니다.",
    notionUrl: "https://app.notion.com/p/36b8937a33b180cc8f31f3cd9919dd82",
    en: {
      title: "Pricing Plan Migration",
      summary:
        "In a move from feature-based billing to plans, owned the plan structure, the pricing logic and migration, and the process for notifying and supporting customers.",
      role: "Migration PM: edge cases, technical review and the overall schedule / customer notification process (prices set by finance)",
      result: "Higher NDR; churn kept under 10%; about 50m KRW in prepayments",
      tags: ["Business Action"],
      background:
        "Prices had to rise to meet business targets, and instead of a simple increase the company moved from feature-based billing to plans.",
      problem:
        "It was the first big billing change since launch, so customers would feel it. Some could see it as paying for features they did not use. Customers using higher-tier features faced large increases. There was also no standard process for telling customers in advance.",
      process: [
        "Plans, timing and team schedules — Confirmed the features in each plan and when the change would take effect, to build the notification process around it",
        "Edge cases — Listed cases that would break under existing policies, such as active contracts and partner services. Decided the logic for each, weighing business goals against customer experience",
        "Customer notification — Set the schedule, channel and message. Wrote and sent the terms-change email. Set up replies to email inquiries, internal notification policy and the basic workflow",
        "Data and dashboard requests — Asked the DA team for a data link to check migration status and automate notices. Also asked for a dashboard of the full simulation data, then reviewed it",
        "Annual contracts — Built an annual-contract process for SMB customers without an AM. Automated contracts and quotes. Led negotiations with customers at risk of leaving",
        "Customer negotiations — Negotiated directly with team leads and CEOs at 10 or more customers. For one that was happy with the service but could not pay full price within a fixed budget, proposed an 18-month contract (6 months discounted, then 12 at list price), which they signed",
        "Checking anomalies — Found contracts registered in Pipedrive but missing from the contract admin by rule and added them in bulk. Found accounts charged the wrong amount after migration in Metabase and fixed them in bulk",
      ],
      fullResult:
        "Reviewed each edge case that legacy code caused during migration and settled the change logic. Terms changes were announced in advance and the migration was completed; NDR increased. Moving at-risk customers to annual contracts brought in about 50m KRW in prepayments, and churn stayed under 10%.",
    },
  },
  {
    id: "proj-flex-4",
    title: "모니터링 에이전트 기획·구축",
    company: "flex",
    period: "2026.04 – 2026.05",
    summary:
      "사람이 하던 AI 상담 답변 검수를 AI 에이전트가 판단하도록 바꿨습니다. 도입 초기에는 사람 검수와 병행해 결과를 비교했고, 이후 개선·양호 건만 사람이 검토하는 업무로 전환했습니다. 사람 검수보다 오판단이 20% 줄었습니다.",
    role: "프로세스 기획 및 AI 에이전트 기획, 구성",
    result: "검수 처리 속도 50% 향상, 사람 검수 대비 오판단 20% 감소, 판정 누락 0건",
    tags: ["프로세스 개선", "고객 경험 개선"],
    background:
      "AI 상담 답변이 잘못된 KB를 참조하거나 할루시네이션을 일으키지 않는지 매일 검수해야 했습니다. 구성원이 주 단위로 돌아가며 맡았습니다.",
    problem:
      "검수 속도가 인입 속도를 따라가지 못해 오후 8시까지 확인하는 날이 많았고, 담당자는 그 주 동안 다른 프로젝트에서 빠졌습니다. SaaS 모니터링 솔루션은 월 약 20만원이라 ROI가 맞지 않았습니다. 데이터를 확인하는 과정에서 휴먼 에러와 누락이 발생해 모니터링 목적을 달성하지 못할 때도 있었습니다.",
    process: [
      "모니터링 프로세스 구조화 — 기존 모니터링 과정을 분석해 단계별 확인 항목, 이상 데이터 발견 시 조치, 팀 내 조치 기준과 가이드라인으로 정리",
      "에이전트 KB 학습 구조 설계 — 답변 모델과 같은 환경에서 검수하면 같은 오류를 반복할 수 있어, Claude Code에 MCP로 검수 전용 에이전트를 따로 구축. Intercom API로 KB를 학습하고 가이드라인·가중치로 판정 점수 산출. 가이드라인과 자체 웹서치로 할루시네이션 방지",
      "피드백·재학습 루프 설계 — 모니터링 결과 피드백을 Notion MCP로 DB화. 판정을 보완할 때 정확도를 체크하고, 응답 데이터로 판단 기준을 다시 설계하고, 재판단·재학습 결과를 리포트",
      "에이전트·업무 프로세스 구축 — 세션 토큰과 서브 에이전트 액션 한계를 고려해 cron으로 자동화. 데이터 판독 → 판정 보강 → 피드백 → 재학습 순으로 판단 로직을 강화하는 에이전트 구축. 결과 활용·피드백 업무 프로세스와 재학습 시 할루시네이션 방지 가이드라인 설정",
      "운영 및 검증 — 점수로 개선 / 양호 / 정확 구간을 나누고, 개선·양호 건만 사람이 검토하고 판정 결과를 피드백. 매일 아침 피드백을 재학습에 반영. 도입 초기에는 사람 검수와 병행 운영하며 결과 교차 비교",
    ],
    fullResult:
      "모니터링 업무를 에이전트로 모두 대체했습니다. 검수 속도가 50% 빨라져 업무 시간 안에 전건을 처리했고, 사람 검수보다 오판단이 20% 적었으며 판정 누락은 0건이었습니다. 확보한 리소스를 다른 프로젝트에 재배치해 리드타임을 10% 단축했습니다.",
    notionUrl: "https://app.notion.com/p/3d48937a33b180dda696d3440123b46e",
    en: {
      title: "Monitoring Agent: Design and Build",
      summary:
        "An AI agent now judges the AI support answers that people used to review. It first ran alongside human review so the results could be compared, and people now check only the fair and needs-work cases. It makes 20% fewer misjudgements than human review.",
      role: "Process design; AI agent design and configuration",
      result: "Review 50% faster; 20% fewer misjudgements than human review; no missed verdicts",
      tags: ["Process Improvement", "Customer Experience Improvement"],
      background:
        "AI support answers had to be checked every day for citing the wrong KB article or hallucinating. Team members took it in weekly turns.",
      problem:
        "Review could not keep up with incoming volume, so checks often ran until 8 p.m. Whoever was on rotation left other projects for the week. A SaaS monitoring tool cost about 200,000 KRW a month and did not pay off. Manual checks also missed things, so the monitoring sometimes failed at its job.",
      process: [
        "Structuring the monitoring — Analysed the existing process and wrote it down. This covered what to check at each step, what to do with anomalous data, and the team's criteria and guidelines",
        "Agent knowledge base — A reviewer in the same environment as the answering model can repeat its mistakes. So a separate review agent was built in Claude Code over MCP. It learns the KB through the Intercom API and scores answers against guidelines and weights, with guidelines and its own web search to prevent hallucination",
        "Feedback and retraining loop — Stored monitoring feedback in a database through Notion MCP. Checked accuracy when verdicts were corrected, redesigned the criteria from the data, and reported on re-judgement and retraining",
        "Agent and team process — Automated runs on cron within session-token and sub-agent limits. The agent reads data, reinforces its verdicts, takes feedback and retrains. Set a team process for using results and giving feedback, and guidelines against hallucination when criteria change",
        "Running and checking — Answers are scored into needs-work / fair / accurate, and people review only the first two and give feedback. Feedback goes into retraining every morning. At first the agent ran alongside human review and the results were compared",
      ],
      fullResult:
        "The agent took over the monitoring entirely. Review ran 50% faster, so every item was cleared within working hours, with 20% fewer misjudgements than human review and no missed verdicts. Moving the freed time to other projects cut their lead time by 10%.",
    },
  },
  {
    id: "proj-flex-2",
    title: "리드 메시지 채널 분기 개선",
    company: "flex",
    period: "2026.01 – 2026.02",
    summary:
      "기존 고객과 잠재 고객을 구분하지 않던 리드 메시지에 분기 기준을 설정했습니다. 담당 AM을 자동 지정해 불필요한 이중 컨택을 방지하고, 업셀링 기회를 창출했습니다.",
    role: "기획 및 테스트",
    result: "AM 담당 고객사 자동 안내, 재계약 성사",
    tags: ["운영 프로세스 개선"],
    background: "리드폼으로 들어온 고객을 기존 고객과 잠재 고객으로 나누지 않았습니다.",
    problem:
      "기존 고객인데도 신규 영업팀이 이력 확인 없이 연락한 뒤 AM에게 이관하는 일이 있었고, 연락 창구가 나뉘면서 AM이 업셀링 기회를 놓쳤습니다. 고객은 담당 AM이 아닌 담당자와 소통한 뒤 이관되면서, 관리받지 못한다고 느낄 수 있었습니다.",
    process: [
      "메시지 내용·채널 정리 — 액션별 메시지 구조와 내용, 발송 채널, 분리 기준 확인",
      "AM 니즈 체크 — 메시지에 들어갈 정보를 필수·선택으로 나눠 구조 설계",
      "메시지·발송 로직 기획 — 메시지 구조, 내용, 하이퍼링크 변수 기획. 신규 채널 / 기존 채널 분기 조건 설정",
      "개발 협업 요청, QA — 기획안으로 개발을 요청하고 진행 상황 확인. PRD 배포 후 메시지 내용과 분기 테스트",
    ],
    fullResult:
      "AM 담당 고객과 AM 배정이 필요한 고객을 팔로업하는 체계를 구축했습니다. 리드 메시지가 들어오면 AM이 먼저 연락해 관계를 쌓았고, 이 과정에서 챔피언을 찾아 재계약 논의를 진행해 실제 재계약을 성사시켰습니다.",
    notionUrl: "https://app.notion.com/p/3498937a33b180d1a478ce45a805aa56",
    en: {
      title: "Lead Message Channel Routing",
      summary:
        "Added routing rules to lead messages that did not separate existing from prospective customers. The assigned AM is now set automatically, which prevents double contact and opens upsell chances.",
      role: "Planning and testing",
      result: "Automatic notice to the assigned AM's accounts; a renewal closed",
      tags: ["Operations Process Improvement"],
      background: "Lead-form submissions were not split into existing and prospective customers.",
      problem:
        "The new-business sales team sometimes contacted existing customers without checking their history, then passed them to AM. With contact split this way, AM missed upsell chances. For customers, talking to someone other than their AM before being passed on felt like nobody was looking after them.",
      process: [
        "Messages and channels — Checked the structure and content of each action's message, the sending channels and how they were split",
        "AM needs — Sorted the information a message needs into required and optional, then designed the structure",
        "Content and send logic — Planned the structure, content and hyperlink variables. Set the conditions for routing to the new or existing channel",
        "Engineering request and QA — Requested the build from the plan and followed progress. Tested message content and routing after production release",
      ],
      fullResult:
        "Set up a follow-up process for customers with an AM and those needing one. When a lead message arrives the AM reaches out first; through that contact the AM found the champion, pursued the renewal and closed it.",
    },
  },

  // JARVIS
  {
    id: "proj-jarvis-6",
    title: "서비스 모니터링 대시보드 제작",
    company: "jarvis",
    period: "2025.04 – 2025.06",
    summary: "서비스 주요 지표를 보는 데이터 대시보드를 만들고, 이를 바탕으로 주요 이슈에 빠르게 대응했습니다.",
    role: "기획 및 운영",
    result: "메인 시즌 안정적인 서비스 운영, 서비스 개선 사항 실시간 파악",
    tags: ["데이터 가공", "분석"],
    process: [
      "운영 필요 지표 선정 — 결제·환불 금액(이슈 환불과 고객 요청 환불 비교), 처리 필요 건 실시간 데이터, 탈퇴 유저 추이(평균 이상일 때 사유 확인), 매 시즌 크리티컬했던 이슈의 재발 모니터링 지표",
      "SQL 쿼리 빌드 — 운영 지표 쿼리와 노운 이슈 모니터링 쿼리 작성",
      "대시보드 제작, 알럿 설정 — 가시성을 고려해 목적별 탭으로 구성. 크리티컬 이슈 알럿과 자동 리프레시 설정",
    ],
    fullResult:
      "메인 시즌 동안 서비스를 안정적으로 운영했고, 개선이 필요한 부분을 실시간으로 확인했습니다. 대시보드로 처리할 건수와 일정을 파악했고, 주요 이슈 현황을 보며 대응 방안과 개선 방향을 정했습니다.",
    notionUrl: "https://app.notion.com/p/1f68937a33b1802a8c58f68718854059",
    en: {
      title: "Service Monitoring Dashboard",
      summary: "Built a data dashboard of the service's key metrics and used it to respond quickly to major issues.",
      role: "Planning and operations",
      result: "Stable operation through the main season; service improvements tracked in real time",
      tags: ["Data Processing", "Analysis"],
      process: [
        "Metrics — Payment and refund amounts, split into issue refunds and customer-requested refunds. Items awaiting processing in real time. Account deletions, with the cause checked on above-average days. Metrics for issues that turned critical in past seasons",
        "SQL queries — Queries for operational metrics and for monitoring known issues",
        "Dashboard and alerts — Tabs by purpose for readability. Alerts on critical issues and automatic refresh",
      ],
      fullResult:
        "The service ran stably through the main season, and areas needing improvement showed up in real time. The dashboard showed how much work was waiting and when, and tracking major issues guided responses and what to improve.",
    },
  },
  {
    id: "proj-jarvis-4",
    title: "서비스 오인지에 따른 서비스 신뢰도 하락 이슈 해결",
    company: "jarvis",
    period: "2025.04 – 2025.05",
    summary:
      "시즌 전환 때마다 고객이 서비스 화면을 오해해 신뢰가 떨어지던 오래된 노운 이슈였습니다. 화면 개선과 별도로 SQL 대상자 추출과 알림톡 자동 발송을 만들어, 같은 이슈의 불만·문의를 95% 줄였습니다.",
    role: "개선안 기획 및 고객 안내 액션 실행",
    result: "동일 이슈 문의 95% 감소, 불필요한 환불 및 PG사 민원 대응 80% 감소",
    tags: ["데이터 분석", "운영 처리"],
    background:
      "세금 신고 기간에 맞춰 서비스를 닫고 다시 열었는데, 다시 열린 뒤에는 기존 이용 내역이 아니라 새 이용 기준으로 대상 여부를 판단했습니다.",
    problem:
      "결제와 신고를 마친 고객이 진행 상황을 확인하러 왔다가 초기화된 화면을 봤고, '서비스 미대상자' 안내를 보고 이용료를 사기당했다고 생각했습니다. 서비스 신뢰도가 떨어지고 부정적인 입소문이 퍼졌습니다.",
    process: [
      "이슈 상황 정의 — 불만의 90%가 전환 후 '대상자 아님' 안내를 받은 고객임을 확인. 소액이라도 다른 연도 신고가 가능한 고객은 불만이 아니라 문의로 들어옴",
      "대상자 구체화 — 개발자와 정확히 소통하려고 대상을 고객 언어가 아닌 DB명·속성명으로 정의",
      "개선 방향 기획 — 메인 시즌(5월)까지 남은 기간과 개발·PD·PM 리소스를 보고 세 가지를 비교. BE 로직 수정은 근본 해결이지만 개발 리소스가 많이 필요하고 사이드 이펙트 우려. FE 화면 개선은 빠르지만 고객이 화면을 자세히 봐야 해결됨. 운영 자체 해결은 바로 실행할 수 있지만 알림톡 비용과 효율 문제",
      "방향 결정, 실행 — 유관 부서 미팅 후 FE 개선으로 결정(로직을 수정하면 삼쩜삼 전체 QA가 필요하고 시즌까지 시간이 부족). 문의가 몰리는 6월 전, 5월 말 배포 목표. 배포가 지연될 경우에 대비해 SQL로 대상자 판단 쿼리를 만들고, 운영계 DB에 대상자가 생기면 알림톡 API가 실행되는 트리거를 만들어 먼저 안내",
    ],
    fullResult:
      "4월 말부터 실시간 알림톡을 자동 발송했고, 5월 말에는 미대상자 화면에 원래 없던 이용 내역·신고 내역 진입점을 추가했습니다(이전 시즌 신고 고객 클릭율 10%). 같은 이슈의 불만·문의는 작년보다 95% 줄었고(작년 6월 인입 카테고리 상위 5% → 올해 하위 5%), 화면 개선보다 알림톡의 효과가 더 컸습니다. 환불 대응이 안 되는 PG사 민원 등 외부 민원은 80% 줄었습니다.",
    notionUrl: "https://app.notion.com/p/2108937a33b18017bc67ca551f9705a6",
    en: {
      title: "Fixing a Trust Issue from a Misread Screen",
      summary:
        "A long-standing known issue: at every seasonal switch, customers misread the service screen and lost trust. Alongside a screen fix, an SQL query and automatic KakaoTalk notices cut complaints and inquiries about it by 95%.",
      role: "Improvement planning and customer notification",
      result: "Inquiries on the issue down 95%; unnecessary refunds and payment-processor complaints down 80%",
      tags: ["Data Analysis", "Operations Handling"],
      background:
        "The service closed and reopened with each tax-filing period, and after reopening it judged eligibility on new usage rather than the customer's history.",
      problem:
        "Customers who had paid and filed came back to check progress and found a reset screen. They took the 'not eligible' notice to mean they had been cheated out of their fee. Trust fell and negative word of mouth spread.",
      process: [
        "Defining the issue — Found that 90% of complaints came from customers told after the switch that they were not eligible. Those who could still file another year, even for a small amount, came in with questions rather than complaints",
        "Defining the affected group — Described it in database and field names rather than customer language, so engineers knew exactly who was meant",
        "Options — Compared three, given the time to the main season (May) and engineering, PD and PM capacity. A back-end fix solves the root cause but is heavy work with side-effect risk. A front-end change is fast but works only if customers read the screen. Handling it in operations is immediate, but notices cost money and are less effective",
        "Decision and execution — After meeting the teams involved, chose the front-end change (a logic change would need QA across all of 삼쩜삼, and time was short), aiming for end of May before the June peak. In case the release slipped, built an SQL query for affected customers and a trigger in the operations database that calls the KakaoTalk API, so customers were told first",
      ],
      fullResult:
        "Real-time KakaoTalk notices ran from the end of April. At the end of May, the not-eligible screen got a new entry point to past usage and filings, which 10% of the previous season's filers clicked. Complaints and inquiries about the issue fell 95% year on year, from the top 5% of last June's inbound categories to the bottom 5%. The notices did more than the screen change. Outside complaints, including those to payment processors that could not handle refunds, fell 80%.",
    },
  },
  {
    id: "proj-jarvis-5",
    title: "크리티컬 노운 이슈 해결 (오신고 문제)",
    company: "jarvis",
    period: "2025.04 – 2025.05",
    summary:
      "오래된 노운 이슈인 부양가족 오신고에 선제적으로 대응하기 위해 경고 메시지 DB를 만들어 기존 데이터와 연결하고, 대상 고객 자동 안내와 문의·환불 처리 기준을 정했습니다.",
    role: "기획, 전체 코드 작성, 운영",
    result: "이슈 후처리 대상 25% 감소, 재정 리스크 약 10억 감소",
    tags: ["데이터 분석", "운영 처리"],
    background:
      "삼쩜삼 이용자 중 요건에 맞지 않는 부양가족을 넣어 신고하는 경우가 있어, 세금 신고가 부정확하게 진행됐습니다.",
    problem:
      "부양가족의 소득 요건은 미리 확인할 수 없었지만, 고객은 삼쩜삼 책임이라고 주장했습니다. 불필요한 재정 손실이 생겼고, 외부 이슈로 커지면서 서비스 신뢰도가 떨어졌습니다.",
    process: [
      "필요 데이터 확인, DB 적재 요청 — 모니터링용 신규 테이블 적재 요청. 신고 중 발생하는 경고 메시지 추출. 경고 메시지와 기존 신고 데이터를 연결하는 키 값 설정",
      "이상 데이터 추출 쿼리 — 기존 신고 데이터와 신규 테이블로 경고 메시지를 받은 대상, 연도, 유형 추출",
      "대상자 안내 메시지 — 세무서 검토로 결과가 바뀔 수 있는 고객에게 보낼 알림톡을 신고 유형별로 세 가지 버전 기획",
      "알림톡 자동 발송 — 쿼리에서 대상자가 나오면 API로 알림톡이 자동 발송되도록 트리거 설정",
      "환불·상담 처리 기준 — 환불이 불가능한 경우의 대응 정책, 고객센터 문의 대응 정책 설정",
      "이슈 모니터링 대시보드 — 대상자 발생률과 환불 여부를 보는 대시보드를 전사에 공유. 발생 추이를 보고 개발 방향을 정할 수 있게 함",
    ],
    fullResult:
      "오신고로 후처리가 필요한 대상이 25% 줄었습니다. 같은 이슈로 작년에 최소 40억을 처리한 것을 기준으로, 환불과 대납 비용에서 약 10억의 재정 리스크를 줄였습니다. 노운 이슈 처리 방향을 설정해 안정적인 서비스 운영 기반을 마련했습니다.",
    notionUrl: "https://app.notion.com/p/1fc8937a33b180d59937f2a226db9d5d",
    en: {
      title: "Resolving a Critical Known Issue (Incorrect Dependant Filings)",
      summary:
        "Incorrect dependant claims were a long-standing known issue. To catch them, built a database of filing warnings linked to existing data, with automatic notices to affected customers and rules for inquiries and refunds.",
      role: "Planning, all of the code, and operations",
      result: "Cases needing follow-up down 25%; about 1bn KRW less financial risk",
      tags: ["Data Analysis", "Operations Handling"],
      background: "Some 삼쩜삼 users claimed dependants who did not meet the requirements, so returns were filed incorrectly.",
      problem:
        "Dependants' income could not be checked in advance, yet customers blamed 삼쩜삼. This caused avoidable financial losses, and as it became a public issue, trust in the service fell.",
      process: [
        "Data and table request — Requested a new monitoring table. Extracted the warnings shown during filing. Set a key linking them to existing filing data",
        "Anomaly query — Used existing filings and the new table to extract who got warnings, for which year and of what type",
        "Customer notices — Planned three versions of a KakaoTalk notice, by filing type, for customers whose result could change on tax-office review",
        "Automatic sending — A trigger that sends the notice through the API when the query finds a new case",
        "Refund and support rules — Policy for cases where no refund is possible and for related inquiries to customer support",
        "Issue dashboard — A dashboard of case rates and refund status, shared company-wide so development could respond to the trend",
      ],
      fullResult:
        "Cases needing follow-up after incorrect filings fell 25%. The same issue had cost at least 4bn KRW the previous year. This cut about 1bn KRW of financial risk in refunds and covered payments. Deciding how to handle the known issue gave operations a stable base.",
    },
  },
  {
    id: "proj-jarvis-2",
    title: "즉시환급 테스트 서비스 운영",
    company: "jarvis",
    period: "2025.03 – 2025.04",
    summary:
      "환급까지 오래 걸린다는 불만을 줄이려고 즉시환급 테스트 서비스를 기획하고 오픈했습니다. 수익성은 좋지 않았지만 세무 행정의 한계를 확인했고, 이 결과로 서비스 기획 방향을 바꾸고 재오픈을 준비했습니다.",
    role: "신규 서비스(즉시환급) 운영 담당: 고객 플로우 기획, 고객 여정 모니터링, 전체 운영 플로우 구축, 엣지 케이스·이슈 사전 대비와 처리",
    result: "수익성 한계 확인 후 서비스 기획 방향 전환, 운영 이슈 사전 대응 프로세스 구축",
    tags: ["신규 서비스 운영"],
    background:
      "세무 처리는 행정 지연 때문에 신고 후 약 2개월이 걸렸고, 여러 세무 플랫폼이 시장에 들어오고 있었습니다.",
    problem:
      "삼쩜삼의 귀책이 아닌 세무 처리 지연인데도, 신고와 환급금 지급 사이의 시간 차에 대한 고객 불만이 계속 들어왔습니다. 경쟁사가 늘어 경쟁력 확보도 필요했습니다.",
    process: [
      "서비스 방향 기획 — 환급금을 먼저 지급할 때 회수할 수 있는 방법을 세무 행정 절차 안에서 조사하고, 서비스에 넣을 수 있는지 확인",
      "반영 방식 검토 — 전체 대상자로 열면 회수 문제가 생길 수 있어, 전체 로직 변경 대신 테스트 서비스로 임시 오픈",
      "운영 가능성·이슈 케이스 검토 — 입금 대상 판단, 입금 방법 등을 운영 인력으로 할 수 있는지 확인. 기존 환급 신고의 이슈 케이스별 대응안 마련(대응이 어려운 대상은 테스트에서 제외). BPO 전달용 서비스 플로우·대응 문서 제작. Redash로 서비스 여정과 엣지 케이스 모니터링 대시보드 제작",
      "일부 대상 운영 서버 배포 — 결제, 서비스 완료 여부, 이슈 발생 모니터링",
      "오류 발생, 수정 — 금액 계산 로직 오류를 크리티컬 이슈로 보고 서비스 진입을 임시 차단. PM·BE에 수정 요청 후 QA, 후처리 진행",
      "테스트 결과 확인 — 지급 금액의 환수 여부 확인. 세무서 처리 방식이 국세청 행정 가이드라인과 달라, 기획에 쓴 행정 방안의 유효성이 사실상 없음을 확인",
    ],
    fullResult:
      "선지급한 환급금의 환수율은 60%였습니다. 환수하지 못한 건 중 10%는 고객 어뷰징(의도적 오신고, 고액 체납자의 의도적 신고), 90%는 세무서 오처리였습니다. 서비스가 아니라 행정의 문제라 단기간에 해결할 수 없었고, 같은 기획으로는 수익성에 도움이 되지 않는다는 결론을 냈습니다. 이번에 처음 확인한 어뷰징 케이스와 세무서 처리 문제에는 운영 대응안을 만들었고, 오픈 초기에 대시보드로 이슈를 빠르게 확인하면서 모니터링의 중요성을 확인했습니다.",
    notionUrl: "https://app.notion.com/p/2138937a33b180b5b062fcb1a9e64a59",
    en: {
      title: "Instant Refund Test Service",
      summary:
        "Planned and opened a test service paying refunds immediately, to answer complaints about long waits. Profitability fell short, but it showed the limits of tax administration, which led to a new service plan and a relaunch.",
      role: "Operations owner for the instant-refund service: customer flow, journey monitoring, end-to-end operations, and preparing for and handling edge cases and issues",
      result: "Profitability limits found, leading to a change in the service plan; process for handling issues in advance",
      tags: ["New Service Operations"],
      background:
        "Tax processing took about two months after filing because of administrative delay, and more tax platforms were entering the market.",
      problem:
        "Customers kept complaining about the wait between filing and receiving the refund, even though the delay was in tax processing, not 삼쩜삼. Growing competition also called for an edge.",
      process: [
        "Service direction — Researched how an advance refund could be recovered within tax administration procedures, and whether that could be built into the service",
        "Scope — Recovery problems could follow a full rollout, so a temporary test service was opened instead of changing the logic for everyone",
        "Feasibility and issue cases — Checked whether operations staff could decide who to pay and how. Prepared responses for each known issue case from past refund filings (cases that could not be handled were excluded). Wrote the service flow and response guide for the BPO team. Built a Redash dashboard for the service journey and edge cases",
        "Release to some users — Monitored payment, completion and issues",
        "Error and fix — Treated an amount-calculation error as critical and temporarily blocked entry. Requested the fix from PM and back end, ran QA and handled the follow-up",
        "Results — Checked whether paid amounts were recovered. Tax offices' handling differed from the National Tax Service's guidelines, so the administrative route the plan relied on did not work in practice",
      ],
      fullResult:
        "60% of advance refunds were recovered. Of the rest, 10% was customer abuse (deliberate incorrect filings, deliberate filings by large tax debtors) and 90% was tax-office processing errors. The problem was administrative, not in the service, so it could not be fixed quickly, and the same plan would not help profitability. Responses were prepared for the newly found abuse cases and tax-office problems, and catching issues early through the dashboard showed how much monitoring matters.",
    },
  },
  {
    id: "proj-jarvis-3",
    title: "백오피스 기능 개선 (로직 고도화 및 기능 개선)",
    company: "jarvis",
    period: "2024.07 – 2025.05",
    summary:
      "백오피스에서 개선이 필요한 기능을 정리해 초기 기획을 하고, 서비스 변화에 맞춘 기능 추가와 로직 오류 수정을 이끌었습니다. 리드 타임이 줄어 운영 업무 효율이 50% 올랐습니다.",
    role: "백오피스 기능 개선 기획 및 작업 리딩",
    result: "운영 업무 효율성 50% 증대, BE 및 운영 리소스 확보",
    tags: ["서비스 개선"],
    background: "신규 서비스 추가, 기존 로직 변경 등 서비스 변경이 많았습니다.",
    problem:
      "백오피스에서 지원하지 않는 작업은 BE 개발자가 따로 확인하고 처리해야 했습니다. 단순 확인이나 응대도 전보다 리드 타임이 300% 이상 늘어 업무 효율이 떨어지고 고객 불만이 늘었습니다.",
    process: [
      "개선 필요 사항 리스트업 — 기능 추가로 필요해진 기능, 운영에 필요한 기능, 개선이 필요한 로직 확인. 우선순위 HIGH 이상만 기획 대상으로 선정",
      "개선안 기획 — 아이템별 초기 기획, 필요 스펙과 버튼 동작 정의",
      "개발 논의 — PM과 일정·담당 논의. 필수 티켓과 후순위 티켓을 다시 나눈 뒤 개발 리딩",
      "개발 확인, QA — 진행 상황 확인. STG 배포 건이 제대로 동작하는지 확인 후 전달",
    ],
    fullResult:
      "필수 아이템의 개선과 배포를 마쳤고, 제외한 아이템은 하반기 개선 대상으로 넘겼습니다. 업무 효율은 50% 올랐고, 단순 확인·보정에 들던 BE 리소스를 확보했습니다.",
    notionUrl: "https://app.notion.com/p/2278937a33b1802e9009c523b9560ab4",
    en: {
      title: "Back-Office Improvements (Logic and Features)",
      summary:
        "Listed the back-office features that needed work and wrote initial plans. Then led the work to add features the changing service needed and fix ones broken by logic errors. Shorter lead times raised operational efficiency by 50%.",
      role: "Back-office improvement planning and leading the work",
      result: "Operational efficiency up 50%; back-end and operations time freed",
      tags: ["Service Improvement"],
      background: "New services were added and existing logic changed many times.",
      problem:
        "Anything the back office did not support had to be checked and handled by back-end engineers. Even simple checks and replies took over 300% longer than before, so efficiency fell and complaints rose.",
      process: [
        "Listing what to fix — Checked features needed for new functions, features operations needed and logic to fix. Kept only HIGH priority and above for planning",
        "Planning — Initial plan for each item, with specs and button behaviour",
        "Engineering discussion — Agreed schedule and owners with PM, re-sorted tickets into must-have and later, and led development",
        "Progress and QA — Followed progress, checked staging releases for correct behaviour and reported back",
      ],
      fullResult:
        "All must-have items were improved and released, and the rest moved to the second half. Efficiency rose 50%, and back-end engineers spent less time on simple checks and corrections.",
    },
  },
  {
    id: "proj-jarvis-1",
    title: "신규 서비스 런칭 운영 준비 및 서비스 운영",
    company: "jarvis",
    period: "2023.10 – 2024.05",
    summary: "신규 환급 서비스 런칭 전에 운영 정책과 알림톡을 준비하고, 런칭 후 서비스 운영을 맡았습니다.",
    role: "프로젝트 서비스 운영 담당",
    result: "운영 프로세스 확립으로 안정적 런칭 기여, 전체 매출의 20.13% 기여",
    tags: ["신규 서비스 운영"],
    background: "더 많은 환급을 제공해 고객을 늘리기 위해 신규 환급 서비스를 열었습니다.",
    problem: "신규 서비스라 기존 환급 절차와 다른 운영 방식이 필요했지만, 관련 정책이 없었습니다.",
    process: [
      "서비스 파악, 운영 정책 설정 — 대상자 판단, 결제·환불, 엣지 케이스 대응, 고객센터 응대, 어드민 처리 절차",
      "모니터링 대시보드·쿼리 — 정상 플로우 데이터와 비정상 로그 추적 쿼리 작성. 고객 여정 대시보드로 특이 데이터를 보고 이슈 리포팅. 노운 이슈 팔로업 쿼리와 알럿, 클렌징 대상 데이터 확인 쿼리 작성",
      "서비스 운영 — 제출 서류 검토, 이용 중 발생한 이슈 공유, 운영 개선점 기획 후 PM 전달, 고객 경험 개선 아이디어 제안",
    ],
    fullResult: "운영 프로세스를 갖춰 서비스가 안정적으로 자리 잡는 데 기여했고, 신규 서비스가 전체 매출의 20.13%를 차지했습니다.",
    notionUrl: "https://app.notion.com/p/1418937a33b180a0be91dd0c447a1c8a",
    en: {
      title: "New Refund Service Launch Operations",
      summary: "Before a new refund service launched, prepared its operating policies and KakaoTalk notices, then ran the service after launch.",
      role: "Service operations owner",
      result: "Operations process helped the launch go smoothly; 20.13% of total revenue",
      tags: ["New Service Operations"],
      background: "The company opened a new refund service to attract customers by offering more refunds.",
      problem: "The new service needed different operations from the existing refund process, and there were no policies for it.",
      process: [
        "Service and policy — Eligibility, payment and refunds, edge cases, customer-support replies and admin procedures",
        "Monitoring dashboard and queries — Queries for normal flow data and abnormal logs. A customer-journey dashboard for spotting unusual data and reporting issues. Follow-up queries and alerts for known issues, and queries for data needing cleanup",
        "Running the service — Reviewed submitted documents, raised issues found in use, planned operational fixes for PM, and suggested ways to improve the customer experience",
      ],
      fullResult: "The operations process helped the service settle in, and it accounted for 20.13% of total revenue.",
    },
  },
  {
    id: "proj-jarvis-7",
    title: "고객 만족도 조사 개선 및 대시보드 제작",
    company: "jarvis",
    period: "2023.06",
    summary: "삼쩜삼 이용 고객 만족도 조사의 문항과 로직을 개선하고, 조사 결과로 고객 Pain Point를 해결할 개선 사항을 도출했습니다.",
    role: "기획 및 운영",
    result: "설문 간소화로 응답률 개선, 고객 Pain Point 해결 처리율 작년 대비 50% 상승",
    tags: ["운영 모니터링"],
    process: [
      "기존 문항 검토 — 수집·관리할 지표 정의, 불필요한 문항 삭제. 유관 부서가 원하는 항목은 남기고 나머지는 삭제하거나 간소화",
      "지표 선정 — NPS(추천 점수, 상위권 비율 − 하위권 비율), CES(서비스 편의성, 평균 점수), 재이용 여부(신뢰도 판단)",
      "대시보드 기획·코딩 — R shinydashboard로 대시보드를 만들어 사이트로 배포, 전사 관리 대시보드로 사용",
    ],
    fullResult: "설문을 평균 10문항에서 5문항으로 줄여 응답률이 올랐습니다. 대시보드로 Pain Point를 확인해 해결 처리율이 작년보다 50% 올랐습니다.",
    notionUrl: "https://app.notion.com/p/6813c9f7691540aeb5bad0b7a7902033",
    en: {
      title: "Customer Satisfaction Survey Improvement and Dashboard",
      summary: "Revised the questions and logic of the 삼쩜삼 customer satisfaction survey, and used the results to find improvements for customers' pain points.",
      role: "Planning and operations",
      result: "Higher response rate from a shorter survey; pain-point resolution rate up 50% year on year",
      tags: ["Operations Monitoring"],
      process: [
        "Reviewing questions — Defined the metrics to collect, removed unneeded questions, kept what other teams wanted and cut or shortened the rest",
        "Metrics — NPS: share of high scores minus share of low scores. CES: ease of use, as an average. Intent to use again, as a sign of trust",
        "Dashboard — Built with R shinydashboard and deployed as a site used across the company",
      ],
      fullResult: "Cutting the survey from an average of 10 questions to 5 raised the response rate. Pain points found on the dashboard lifted the resolution rate 50% year on year.",
    },
  },

  // MIDAS
  {
    id: "proj-midas-1",
    title: "고객 요구사항 기반 기능 개선 및 백로그 해소",
    company: "midas",
    period: "2022.05 – 2022.12",
    summary: "쌓여 있던 고객 요구사항을 개선 항목으로 정리하고 우선순위를 정해 기능 개선까지 반영했습니다.",
    role: "개선 항목 정의 및 우선순위 수립, 기능 기획, 개발 협업, QA",
    result: "누적 백로그 5건 해소, 기존 고객 재계약 기반 마련",
    tags: ["서비스 개선"],
    background: "고객사가 계속 요청한 개선 항목이 처리되지 못한 채 쌓여 있었습니다.",
    problem: "기존 고객의 요청이 반영되지 않아 불만이 계속 쌓였고, 미해결 상태가 길어지면서 재계약 시점의 리스크로 이어졌습니다.",
    process: [
      "요구사항 분류, 우선순위 — VOC와 고객사 요청을 성격별로 나누고 영향 범위와 처리 난이도로 순서 결정",
      "기능 개선 기획 — 항목별 요구사항 정의, 개발 조직과 구현 범위 협의",
      "QA, 반영 — 개발 완료 건 검증 후 서비스 반영, 고객사 안내",
    ],
    fullResult:
      "오래 남아 있던 요구사항을 정리해 주요 고객의 백로그 5건을 해결했습니다. 기능 개선 요청을 검토-기획-개발 순으로 처리하는 프로세스를 구축했고, 기존 고객 재계약 기반을 마련했습니다.",
    notionUrl: "https://app.notion.com/p/3b18937a33b1811f842bc7566475919f",
    en: {
      title: "Feature Improvements from Customer Requests and Backlog Clearance",
      summary: "Turned piled-up customer requests into improvement items, set priorities and carried them through to shipped features.",
      role: "Defining and prioritising improvement items, feature planning, engineering collaboration, QA",
      result: "5 backlog items cleared; supported existing customers' renewals",
      tags: ["Service Improvement"],
      background: "Improvements customers had asked for repeatedly were piling up.",
      problem: "Existing customers' requests went unaddressed, so dissatisfaction built up, and the longer they stayed open the bigger the risk at renewal.",
      process: [
        "Sorting and priorities — Grouped VOC and customer requests by type and ordered them by impact and difficulty",
        "Planning — Defined requirements for each item and agreed scope with engineering",
        "QA and release — Verified finished work, released it and told customers",
      ],
      fullResult:
        "Long-standing requests were sorted out and 5 backlog items for key customers resolved. A review–plan–build process for improvement requests was set up, which supported existing customers' renewals.",
    },
  },
  {
    id: "proj-midas-2",
    title: "VOC 기반 개선 운영 및 시나리오봇 응대율 개선",
    company: "midas",
    period: "2022.01 – 2022.03",
    summary: "VOC를 데이터로 추출·분류해 개선 항목으로 연결하고, 시나리오봇 응대 구조도 함께 개선했습니다.",
    role: "VOC 추출 및 분류, 개선 항목 정의, 업그레이드 플래닝 반영 관리, 시나리오봇 개선",
    result: "상반기 VOC 반영률 62% 달성, 시나리오봇 처리율 13% 개선",
    tags: ["운영 개선"],
    background: "시나리오봇이 자세히 답하는 문의인데도 고객 문의가 계속 들어왔습니다.",
    problem: "VOC가 응대 단계에서 끝나고 개선 항목으로 이어지지 않았습니다. 시나리오봇이 처리하지 못해 상담으로 넘어가는 문의도 많았습니다.",
    process: [
      "VOC 데이터 추출·분류 — 문의 데이터를 분석해 반복 유형 정리",
      "개선 항목 정의, 반영 관리 — 유형별 제품 개선 항목을 도출해 업그레이드 플래닝에 전달하고 반영 여부 추적",
      "시나리오봇 구조 개선 — 봇이 놓치던 문의 유형을 찾아 응답 시나리오 보완",
    ],
    fullResult:
      "문의 데이터가 제품 개선으로 이어지는 흐름을 만들었고, 시나리오봇 답변 해결률을 높여 운영 시간이 아니어도 고객이 원하는 정보를 찾을 수 있는 환경을 조성했습니다. 상반기 VOC 반영률 62%, 시나리오봇 처리율 13% 개선을 달성했습니다.",
    notionUrl: "https://app.notion.com/p/3b18937a33b181d6a9deec4cc34ffba9",
    en: {
      title: "VOC-Driven Improvements and Scenario Bot Resolution",
      summary: "Extracted and classified VOC from data and tied it to improvement items, and reworked how the scenario bot handles inquiries.",
      role: "VOC extraction and classification, defining improvement items, tracking them through upgrade planning, scenario bot improvement",
      result: "62% of VOC reflected in H1; scenario bot resolution up 13%",
      tags: ["Operations Improvement"],
      background: "Customers kept contacting support even about questions the scenario bot already answered in detail.",
      problem: "VOC stopped at the support stage and never became improvements. Many inquiries the bot could not handle went to agents.",
      process: [
        "Extracting and classifying VOC — Analysed inquiry data to group recurring types",
        "Improvement items and tracking — Drew product improvements from each type, passed them to upgrade planning and tracked whether they shipped",
        "Scenario bot — Found the inquiry types the bot missed and filled in its response scenarios",
      ],
      fullResult:
        "Inquiry data now feeds product improvement, and a better bot resolution rate lets customers find answers outside support hours. 62% of VOC was reflected in H1, and the bot's resolution rate improved by 13%.",
    },
  },
  // PERSONAL: Side Projects section, not an employer
  {
    id: "proj-personal-4",
    title: "한국어 slop 표현 교정 스킬 제작 및 배포",
    company: "personal",
    period: "2026.12",
    summary:
      "AI로 작성한 문서에 반복되는 한국어 slop 표현을 교정하는 Claude Code 스킬을 만들어 깃헙에 배포했습니다. 개인 프로젝트와 업무에서 모두 사용하고 있습니다.",
    role: "개인 프로젝트",
    result: "깃헙 배포, 문장 구조와 단어를 고치는 시간 대폭 감소",
    tags: ["Claude Code 스킬 개발"],
    background:
      "AI로 문서나 초기 기획안을 작성하고 확인할 때 slop 표현이 나왔고, Claude가 반복하는 slop 표현이 명확했습니다. 기존 Unslop 스킬은 영어 기준이었습니다. 한글은 코드가 아닌 화면을 직접 읽어 처리해 정확도가 낮았고, 문제를 해결하지 못했습니다.",
    process: [
      "조사 및 학습 — 단어 변환, 형용사 위치, 인과 관계 등 반복적으로 나오는 slop 표현 조사. 다양한 상황으로 문서 작성 드라이런을 진행해 자주 나오는 표현 학습",
      "기획 — 주요 표현의 처리 방안 설정. 가이드 제공, 자체 판단, 피드백으로 이어지는 루프 구조화",
      "드라이런 및 테스트 — Skill generator로 초안을 만들고 기존 문서로 드라이런 반복. Claude가 생성한 문서의 수정 내용을 파악해 가이드 고도화. 판정이 모호한 부분은 상황별로 나눠 단어 대치와 문장 표현 룰셋 설정. 직접 수정한 문서와 스킬 결과물을 비교해 정확도 테스트",
    ],
    fullResult:
      "깃헙 배포로 업데이트 구조를 구축했습니다(github.com/wuugi/kr-unslop). 문서 작성, 앱 제작 등 한글로 작성하는 문서 전반에 활용하며, 문장 구조와 단어를 고치는 시간이 대폭 줄었습니다. 업무에서도 사용해 업무 효율성을 높이는 데 기여했습니다. 원하는 방향으로 수정하지 못하는 부분은 스킬을 업데이트하며 개선하고 있습니다.",
    notionUrl: "https://app.notion.com/p/43a8937a33b1803a9094f82ea97659c0",
    en: {
      title: "Korean Slop-Editing Skill: Build and Release",
      summary:
        "Built a Claude Code skill that corrects the Korean slop phrasing that keeps appearing in AI-written documents, and released it on GitHub. I use it in personal projects and at work.",
      role: "Personal project",
      result: "Released on GitHub; far less time spent fixing sentence structure and wording",
      tags: ["Claude Code Skill Development"],
      background:
        "Slop phrasing showed up when writing documents with AI and reviewing early plans, and Claude clearly repeated the same phrases. The existing Unslop skill was based on English. It handled Korean by reading the screen directly rather than through code, so accuracy was low and the problem remained.",
      process: [
        "Research — Looked into recurring slop: word substitutions, adjective placement and how cause and effect is phrased. Dry-ran document writing for various situations to learn which phrases come up most",
        "Planning — Decided how to handle the main phrases. Structured a loop of guidance, the skill's own judgement and feedback",
        "Dry runs and testing — Drafted the skill with a skill generator and ran it repeatedly on existing documents. Refined the guide from corrections to documents Claude had written. Split ambiguous cases by situation and set rules for word replacement and phrasing. Tested accuracy by comparing hand-edited documents with the skill's output",
      ],
      fullResult:
        "The GitHub release set up a way to ship updates (github.com/wuugi/kr-unslop). I use it across Korean writing, from documents to app building, and spend far less time fixing sentence structure and wording. It also helps me work more efficiently on the job. Where it does not yet edit the way I want, I keep updating it.",
    },
  },
  {
    id: "proj-personal-1",
    title: "안드로이드 런처 앱 기획 및 개발",
    company: "personal",
    period: "2026.08 – 현재",
    summary:
      "쿼티 스마트폰에 특화된 기능을 바탕으로 런처 앱을 기획하고 개발했습니다. Play Store 정식 출시를 통한 앱 수익화가 목표입니다.",
    role: "개인 프로젝트",
    result: "Q search Launcher 개발, Play Store 비공개 테스트 진행 중",
    tags: ["앱 기획 및 개발"],
    background:
      "다양한 쿼티 스마트폰이 다시 나오고 있습니다. 폼팩터의 한계로 기존 런처는 불편했고, 기본 앱은 쿼티 키보드 하드웨어를 활용하지 못했습니다.",
    process: [
      "조사 — 레퍼런스 체크. Windows PowerToys, macOS Spotlight 기능 조사. 쿼티 스마트폰 minimal phone OS 데모 기능을 바탕으로 기능 조사. Android 접근성 기능과 홈 런처로 구현할 수 있는 기능 조사",
      "기획 — 서비스 니즈와 화면 레이아웃 기능 정리: 기능 요청 사항, 메뉴 트리, 서비스 애니메이션. 유료화를 고려해 무료 기능과 유료 기능 분리",
      "구현 및 테스트 — Claude Code로 앱 개발 및 테스트. GSD 스킬로 페이즈 단위 기획, 설계, 구현. 페이즈별 테스트와 백로그 관리. 실기기 실사용 테스트 후 개선사항을 정리해 페이즈로 구현",
    ],
    fullResult: "Q search Launcher 앱을 개발했고, Play Store 비공개 테스트를 진행하고 있습니다.",
    notionUrl: "https://app.notion.com/p/4298937a33b18017a159c07c84751083",
    en: {
      title: "Android Launcher App: Planning and Development",
      period: "2026.08 – Present",
      summary:
        "Planned and built a launcher app around features suited to QWERTY smartphones. The goal is to monetise it through a full Play Store release.",
      role: "Personal project",
      result: "Built Q search Launcher; closed testing on Play Store in progress",
      tags: ["App Planning and Development"],
      background:
        "Many QWERTY smartphones are coming back. Their form factor makes existing launchers awkward, and stock apps do not use the hardware keyboard.",
      process: [
        "Research — Checked references. Looked at Windows PowerToys and macOS Spotlight. Studied features from the minimal phone OS demo for QWERTY phones. Looked at what Android accessibility features and a home launcher can do",
        "Planning — Listed service needs and screen layout features: feature requests, menu tree, animations. Split features into free and paid with monetisation in mind",
        "Build and test — Built and tested the app with Claude Code. Planned, designed and built phase by phase with the GSD skill. Tested each phase and kept a backlog. Used it on a real device, listed improvements and built them as phases",
      ],
      fullResult: "Built the Q search Launcher app; closed testing on Play Store is in progress.",
    },
  },
  {
    id: "proj-personal-2",
    title: "주식 자동 매수, 매도 로직 및 프로그램 기획 / 개발",
    company: "personal",
    period: "2026.10 – 2026.11",
    summary:
      "로직 기반 주식 매수·매도 주문을 자동화했습니다. 보유 수량, 잔고, 평단에 따라 주문이 달라지고, 체결 여부 수집과 수익률 계산도 자동으로 합니다.",
    role: "개인 프로젝트",
    result: "최초 승인 이후 매수·매도 자동 실행",
    tags: ["서비스 기획 및 자동 로직 구현"],
    background:
      "특정 프로젝트로 주식을 매수, 매도하면서 로직에 따른 반복 주문이 매일 발생했습니다. Open API를 제공하는 증권사도 늘었습니다.",
    process: [
      "조사 — Open API 기능 제공 범위 확인: 주문(일반 주문, LOC 주문), 보유 수량, 시초가, 종가",
      "기획 — 종목, 예산, 현재 평단가 등을 입력하고 관리하는 프로젝트 입력 페이지. 보안을 위해 로컬 서버 기반으로 기획. 안전성을 위해 최초 주문 시 금액을 안내하고 승인 / 거부하는 시스템",
      "구현 및 테스트 — Claude Code로 로직 구현. 로컬 실행을 위해 bat 실행 파일로 구현. API 키는 .env로 관리하고 Claude에 제공하지 않음. 최초 승인 / 거절에 텔레그램 봇 활용. 최초 주문 시 정확도를 확인하고, 오류 시 오주문을 막는 안전장치 구현 및 테스트. 자동 주문과 체결 결과 안내에 ntfy 서버 메시지 테스트",
    ],
    fullResult: "최초 승인 이후 로직에 따른 매수·매도가 자동으로 실행됩니다. 이상이 있으면 알림을 보내고 주문을 막도록 했으며, 지금까지 이상이 발생한 적은 없습니다. 현재도 계속 활용하고 있습니다.",
    notionUrl: "https://app.notion.com/p/4298937a33b1802e816ce1279e139fb1",
    en: {
      title: "Automated Stock Trading Logic and Program",
      summary:
        "Automated rule-based buy and sell orders. Orders change with holdings, balance and average price, and fills and returns are collected and calculated automatically.",
      role: "Personal project",
      result: "Buy and sell orders run automatically after a one-time approval",
      tags: ["Service Planning and Automation Logic"],
      background:
        "Running a specific trading plan meant repeated rule-based orders every day. More brokers now offer an Open API.",
      process: [
        "Research — Checked what the Open API covers: orders (regular and LOC), holdings, opening and closing prices",
        "Planning — An input page to enter and manage stock, budget and current average price. Local-server design for security. For safety, the first order shows its amount and waits for approval or rejection",
        "Build and test — Built the logic with Claude Code, packaged as a .bat file to run locally. API keys kept in .env and not given to Claude. Telegram bot for the first approval or rejection. Checked accuracy on the first order, and built and tested a safeguard against wrong orders on error. Tested ntfy server messages for order and fill notices",
      ],
      fullResult: "After a one-time approval, rule-based orders run automatically. If something looks wrong, the program sends an alert and blocks the order. This has not happened so far. Still in use.",
    },
  },
  {
    id: "proj-personal-3",
    title: "AI 활용 대시보드 구현 및 업무 프로세스 개선",
    company: "personal",
    period: "2026.10 – 2026.11",
    summary:
      "월간 보고용 데이터를 수집하고 가공하는 데 리소스가 많이 들었습니다. Claude Code로 데이터 가공 구조와 보고에 필요한 대시보드를 만들었습니다.",
    role: "개인 프로젝트 (다른 회사 재직자의 업무 개선 지원)",
    result: "업무 시간 50% 단축, 데이터 정확도 100% 유지",
    tags: ["대시보드 구축 및 전환"],
    background:
      "월간 보고에 필요한 데이터를 수집하고 가공하는 데 리소스가 많이 들었습니다. 스프레드시트로 만든 대시보드는 가시성이 떨어졌습니다. 특히 어느 담당자의 채널에서 forecast gap이 큰지 바로 보이지 않아, 미팅 사이에 손으로 계산해 전달했습니다. 수기로 입력한 데이터를 다시 가공하면서 휴먼 에러도 발생했습니다.",
    process: [
      "조사 — 데이터 수집, 입력, 가공, 분석으로 이어지는 업무 흐름 파악. 대시보드에 필요한 데이터 범위, 주요 기능, 차트 확인",
      "기획 — Claude Code로 데이터 가공 구조 기획. 실제 업무 데이터는 사용하지 않고 가상 데이터로 데이터 구조 변환 기획. 탭 전환, 노출 차트 등 대시보드 레이아웃 기획",
      "구현 및 테스트 — Claude Code 스킬로 대시보드 구현. 대시보드 스킬을 만들고 slop 표현 삭제. 가상 데이터로 대시보드를 구현한 뒤 테스트",
      "실제 업무 적용 — 데이터 입력, 차트 제작, 분석, 보고 자료 작성에 걸린 시간과 정확도를 전월과 비교해 효과 확인. 담당자에게 데이터를 받는 단계는 단축이 제한적이었고, 그 이후 단계에서 시간 단축",
    ],
    fullResult:
      "실제 업무에서 측정한 작업 시간이 50% 줄었고, 데이터 정확도는 이전 업무와 같은 100%를 유지했습니다. 대시보드 가시성이 좋아져 보고 자료의 정확도와 가시성이 높아졌고, 부족한 부분에 대한 대응 플랜을 세우기 쉬워졌습니다.",
    notionUrl: "https://app.notion.com/p/4298937a33b180579584e554f91607fb",
    en: {
      title: "AI-Built Dashboard and Workflow Improvement",
      summary:
        "Collecting and preparing data for monthly reports took a lot of effort. Built the data-processing structure and the reporting dashboard with Claude Code.",
      role: "Personal project (helping someone at another company improve their work)",
      result: "Work time cut by 50%, data accuracy kept at 100%",
      tags: ["Dashboard Build and Migration"],
      background:
        "Collecting and preparing data for monthly reports took a lot of effort. A spreadsheet dashboard was hard to read. It was hard to see whose channel had a large forecast gap, so the gaps were calculated by hand between meetings. Reprocessing manually entered data also caused errors.",
      process: [
        "Research — Mapped the flow from collecting and entering data to processing and analysis. Confirmed the data range, key functions and charts the dashboard needed",
        "Planning — Planned the data-processing structure with Claude Code. Used mock data, not real work data, to plan the structure conversion. Planned the layout: tabs and which charts to show",
        "Build and test — Built the dashboard with a Claude Code skill. Made a dashboard skill and removed slop phrasing. Built with mock data, then tested",
        "Use at work — Compared the hours and accuracy of data entry, charting, analysis and report writing with the previous month. Waiting for others to send data could be shortened only a little; the time was saved in the steps after that",
      ],
      fullResult:
        "Working time measured in real use fell by 50%, and data accuracy stayed at 100%, as before. A clearer dashboard made the reports more accurate and easier to read, and made it easier to plan for gaps.",
    },
  },
];

/**
 * Mirrors the Notion skills database exactly — names and `level` (its 상태 number)
 * as authored there. Notion lists no process skills, so that category is empty
 * and the panel drops it rather than printing an empty column.
 */
export const skillsData: SkillItem[] = [
  { name: "SQL (Redash / Databricks)", level: 80, category: "data" },
  { name: "Python (AI-assisted)", level: 50, category: "data" },
  { name: "R", level: 70, category: "data" },
  { name: "Excel (spreadsheet)", level: 90, category: "data" },
  { name: "Claude", level: 90, category: "data" },
  { name: "Slack", level: 90, category: "tool" },
  { name: "Word", level: 80, category: "tool" },
  { name: "Figma", level: 50, category: "tool" },
  { name: "Claude Code (MCP)", level: 90, category: "tool" },
  { name: "Apps Script", level: 80, category: "tool" },
  { name: "Activepieces", level: 80, category: "tool" },
];

export const companyLabels: Record<CompanyKey, string> = {
  flex: "플렉스",
  jarvis: "자비스앤빌런즈",
  midas: "마이다스인",
  personal: "사이드 프로젝트",
};

export const companyLabelsEn: Record<CompanyKey, string> = {
  flex: "Flex",
  jarvis: "Jobis & Villains",
  midas: "Midas-in",
  personal: "Side Project",
};
