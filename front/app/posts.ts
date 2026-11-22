import { seoulLowRiseHomes } from "./articles/seoul-low-rise-homes";

type Source = { title: string; url: string };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  isoDate: string;
  readTime: string;
  language?: string;
  sections: {
    title: string;
    paragraphs: string[];
    sources?: Source[];
    table?: { headers: string[]; rows: [string, ...(string | Source[])[]][] };
  }[];
};

export const posts: Post[] = [
  seoulLowRiseHomes,
  {
    slug: "beyond-ai-enablement-and-control",
    title: "AI 시대의 IT 산업은 활용과 규제, 두 축으로 나뉠까",
    excerpt: "AI가 기술 활용의 문턱을 낮출수록 통제의 중요성은 커진다. 그러나 이 두 흐름만으로 미래의 IT 산업 구조를 설명하기는 어렵다.",
    category: "Engineering",
    date: "September 27, 2026",
    isoDate: "2026-09-27",
    readTime: "10 min",
    language: "ko",
    sections: [
      {
        title: "그럴듯한 전망에 숨어 있는 도약",
        paragraphs: [
          "가까운 미래의 IT 생태계는 두 가지 산업을 중심으로 재편될 것이라는 가설을 생각해 보자. 하나는 AI를 통해 기능·서비스·기술을 자유롭게 활용하도록 돕는 산업이고, 다른 하나는 규정을 벗어난 활용을 감지하고 제한하는 산업이다. 여기서 자유롭다는 말은 무료나 무제한이라는 뜻보다, 전문 지식 없이도 원하는 기능을 조합하고 사용할 수 있다는 뜻으로 해석한다. 규제 역시 정부의 법 집행뿐 아니라 보안, 권한 관리, 규정 준수 지원을 포함한다고 보자.",
          "이 가설은 중요한 변화를 짚는다. 사용자가 자연어로 원하는 작업을 요청할 수 있게 되면, 개별 도구의 사용법을 익히는 부담은 줄어든다. 반대로 AI가 실행할 수 있는 일이 늘어날수록 어디까지 권한을 주고 어떤 행동을 막을지 결정하는 일이 중요해진다. 활용을 돕는 기능과 통제를 돕는 기능 모두 수요가 커질 수 있다.",
          "나는 IT 분야의 역할이 결국 AI 활용과 AI 규제라는 두 영역으로 나뉠 것이라는 전망에 동의한다. 다만 역할의 구분이 곧 기업과 시장의 구분을 뜻하는지는 따져 볼 필요가 있다. 이 글은 먼저 이분화 가설에 동의하는 이유를 설명하고, 그 구분만으로 앞으로 누가 고객에게 돈을 받고 어디에 이익이 남을지까지 설명할 수 있는지를 검토한다."
        ]
      },
      {
        title: "동의하는 지점: IT의 역할은 AI 활용과 AI 규제, 두 영역으로 나뉠 것이다",
        paragraphs: [
          "IT가 수행하는 일을 궁극적인 목적에 따라 나눈다면, 앞으로는 AI 활용과 AI 규제라는 두 영역만으로 정리할 수 있다고 본다. AI 활용은 AI를 통해 원하는 결과를 만들어 내는 일이고, AI 규제는 AI가 할 수 있는 일 가운데 무엇을 허용하고 어떤 조건 아래 실행할지를 정하는 일이다. 이는 이미 확정된 산업 분류가 아니라, AI가 기술을 다루는 보편적인 수단이 된 미래에 대한 전망이다.",
          "이 관점에서 기존의 개발, 인프라, 데이터 처리, 시스템 통합과 운영은 AI 활용에 포함된다. AI가 필요한 기능을 만들고 서비스를 연결할 때 연산 자원을 공급하고 데이터의 품질을 높이며 결과를 안정적으로 전달하는 일은 모두 활용을 가능하게 하거나 개선하기 때문이다. 전문 분야가 계속 존재하더라도, 각 분야가 기여하는 최종 목적은 AI 활용으로 모일 수 있다.",
          "다른 한편에는 AI 규제가 남는다. AI의 실행 능력이 커질수록 접근 권한, 실행 범위, 검증 기준, 승인 절차와 책임을 정해야 하기 때문이다. 여기서 규제는 정부가 위법 행위를 금지하는 좁은 의미를 넘어, 조직과 사용자가 AI의 행동에 조건을 부여하는 통제까지 포함한다. AI를 이용해 보안 위협을 탐지하는 기술도 구현 수단은 AI 활용이지만, 구매 목적이 다른 AI의 행동을 제한하고 감독하는 데 있다면 AI 규제의 역할로 볼 수 있다.",
          "예를 들어 AI가 쇼핑몰을 만들고 주문과 재고를 처리한다면 이는 AI 활용이다. 그 AI가 열람할 수 있는 고객 정보의 범위, 자동으로 환불할 수 있는 금액, 사람의 승인이 필요한 거래를 정하는 것은 AI 규제다. 이때 별도의 운영이나 보안 전문성이 필요하다는 사실은 두 영역이라는 구분을 깨뜨리지 않는다. 각 전문성은 활용을 실현하거나 활용의 경계를 정하는 역할에 속한다. 이런 의미에서 IT가 결국 두 영역으로 재편된다는 가설은 설득력이 있으며, 나 역시 그 방향에 동의한다.",
          "그렇다면 남는 쟁점은 이분화 자체보다 그 의미다. 하나의 기업이 두 역할을 함께 수행할 수도 있고, 활용 영역 안에서도 인프라와 응용 서비스의 수익 구조가 다를 수 있다. 이어지는 논박은 두 영역이라는 전망을 부정하기보다, 그 전망을 기업의 경계와 시장의 수익 구조에 그대로 대입할 때 생기는 한계를 다룬다."
        ]
      },
      {
        title: "기능의 분류만으로 산업 구조를 설명할 수 없다",
        paragraphs: [
          "산업 구조를 설명하는 가설이라면 기업이 무엇을 묶어 팔고 어떤 일을 외부 업체에 맡길지도 어느 정도 예측할 수 있어야 한다. 그런데 활용과 통제는 하나의 제품 안에 공존하기 쉽다. 가상의 업무 자동화 서비스를 떠올려 보자. 이 서비스는 문서를 작성하고 업무 시스템을 호출하면서, 동시에 접근 권한을 확인하고 실행 기록을 남기며 중요한 작업에는 승인을 요구할 수 있다.",
          "이 회사를 활용 산업과 통제 산업 중 어디에 넣어야 할까. 둘 다라고 답할 수 있지만, 그렇다면 두 범주는 기업이나 시장의 경계보다 제품의 속성을 설명한다. 같은 제품이 두 기능을 가진다는 사실만으로 전문 보안 업체가 사라지지는 않는다. 다만 별도 업체가 성장할지, 플랫폼에 기능이 흡수될지는 구매 방식과 비용, 독립적 검증의 필요성에 달려 있다.",
          "활용이라는 범주를 반도체부터 컨설팅까지 모두 담을 만큼 넓히면 거의 모든 IT 사업을 분류할 수는 있다. 그러나 무엇이 성장하고 무엇이 대체될지 구별하기는 더 어려워진다. 분류에 빈틈이 없다는 사실은 미래를 잘 예측한다는 증거가 아니다."
        ]
      },
      {
        title: "사용의 문턱이 낮아져도 공급의 병목은 남는다",
        paragraphs: [
          "AI가 서비스의 사용법을 대신 익힌다고 해서 그 서비스를 제공하는 데 필요한 자원까지 풍부해지는 것은 아니다. 자연어로 복잡한 계산을 요청할 수 있어도 계산을 수행할 장비와 전력은 필요하다. 데이터에 질문할 수 있어도 신뢰할 수 있는 데이터를 수집하고 갱신하는 일은 남는다.",
          "OECD의 AI 인프라 경쟁 보고서는 AI를 뒷받침하는 공급망을 여러 단계로 나누고, 반도체 설계·제조·조립 및 시험에 서로 다른 기업과 전문 투입 요소가 필요하다고 설명한다. 이 자료가 미래의 산업 구조를 확정해 주는 것은 아니다. 다만 사용자의 접근성이 높아지는 현상만으로 공급망의 전문성과 제약이 사라진다고 볼 수 없다는 근거가 된다.",
          "여기서 도출할 수 있는 전망은 조건부다. 기능을 만드는 비용이 크게 떨어지더라도 연산 자원이나 독점적 데이터, 고객에게 도달하는 유통 경로가 희소하게 남는다면 그 자원을 가진 사업자는 계속 대가를 받을 수 있다. 활용과 통제만 살피면, 실제 협상력이 이런 병목에 쌓일 가능성을 놓친다."
        ],
        sources: [{ title: "근거: OECD, Competition in artificial intelligence infrastructure — Overview of the AI supply chain (2025)", url: "https://www.oecd.org/en/publications/competition-in-artificial-intelligence-infrastructure_623d1874-en/full-report/component-5.html" }]
      },
      {
        title: "기능을 만드는 일과 결과를 책임지는 일 사이",
        paragraphs: [
          "논의를 위해 AI가 원하는 기능을 거의 즉시 만들어 준다고 가정해 보자. 그래도 기업 고객이 구매하는 가치가 전부 사라지는 것은 아니다. 고객에게는 기능이 계속 작동하고, 기존 업무에 연결되며, 실패했을 때 복구되는 일이 중요하다. 생성 비용이 낮아졌다는 사실만으로 운영 비용과 실패 비용까지 낮아졌다고 결론 내릴 수는 없다.",
          "예를 들어 AI로 재고 관리 도구를 만들었다고 하자. 실제 도입에는 창고별 상품 코드 통일, 기존 주문 데이터 정리, 반품 처리 방식 합의, 장애 시 수작업 절차 마련이 필요할 수 있다. 모두 규정을 완벽히 지키는 환경에서도 발생하는 일이다. 이 사례는 특정 기업에 대한 관찰이 아니라, 규제 위반을 막는 것만으로 해결되지 않는 수요를 보여 주는 사고실험이다.",
          "고객은 이런 통합과 운영, 책임 있는 지원에 비용을 지불할 수 있다. 이를 전부 활용 지원이라고 부를 수도 있다. 그러나 그렇게 묶으면 범용 기능 제공과 산업별 운영 서비스가 서로 다른 경쟁 조건을 가진다는 점이 가려진다. AI가 구현을 자동화할수록 어떤 문제를 풀지 정하고 결과를 검증하는 역량이 더 중요해질 가능성도 함께 검토해야 한다."
        ]
      },
      {
        title: "통제는 위반을 막는 시장보다 넓다",
        paragraphs: [
          "원래 가설은 통제를 이미 정해진 규정에서 벗어난 행동을 막는 일로 이해하기 쉽다. 그러나 시스템의 위험은 규정 위반과 일치하지 않는다. 허용된 권한 안에서도 AI가 잘못된 파일을 수정하거나 부정확한 내용을 고객에게 안내할 수 있다. 이런 실패를 줄이는 평가는 법적 허용 여부를 판정하는 일과 다르다.",
          "유럽연합 집행위원회의 AI Act 설명도 사용 맥락에 따른 위험을 구분하고, 고위험 시스템에 대한 조치로 위험 관리, 기록, 문서화, 인간의 감독 등을 제시한다. 이 사례는 규제의 모든 형태를 대표하지는 않지만, 통제를 금지 행위의 사후 차단만으로 설명하기 어렵다는 점을 보여 준다.",
          "또한 규칙을 정하고 집행하는 공적 권한과 규정 준수를 돕는 민간 서비스는 구별해야 한다. 법률상 의무, 회사 내부 정책, 플랫폼 이용 조건은 근거와 책임 주체가 다르다. 이를 하나의 규제 산업으로 묶으면 누가 기준을 정하고 누가 그 기준에 따라 제품을 파는지 불분명해진다.",
          "통제 기능의 수요가 커져도 독립된 통제 산업의 매출이 같은 비율로 커진다는 보장은 없다. 일부 기능은 기본 제품에 포함될 수 있고, 일부는 독립 감사나 전문 서비스로 남을 수 있다. 중요한 질문은 통제가 필요하냐가 아니라, 어떤 통제에 고객이 별도의 비용을 지불하느냐다."
        ],
        sources: [{ title: "근거: European Commission, AI Act — A Risk-based Approach", url: "https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai" }]
      },
      {
        title: "그럼에도 두 축이 지배적일 수 있다는 반론",
        paragraphs: [
          "원래 가설을 옹호하는 가장 강한 반론은 이렇다. 인프라와 운영 업체가 남더라도 사용자가 만나는 접점은 소수의 AI 에이전트가 장악하고, 실제 거래는 실행 서비스와 그 실행을 보증하는 서비스에 집중될 수 있다는 것이다. 산업에 여러 단계가 존재한다는 사실만으로 경제적 중심이 두 축에 모일 가능성까지 부정할 수는 없다.",
          "이 주장이 성립하려면 추가 조건이 필요하다. 에이전트가 서로 다른 서비스를 안정적으로 대체할 수 있어야 하고, 고객이 기존 서비스의 관계와 데이터를 옮기는 비용도 충분히 낮아져야 한다. 동시에 검증과 보증은 실행 플랫폼과 분리해서 구매할 이유가 있어야 한다. 반대로 실행과 통제를 한 플랫폼에서 사는 편이 더 저렴하고 편리하다면, 두 산업의 분화보다 통합 플랫폼의 성장으로 나타날 수 있다.",
          "따라서 앞으로 관찰할 것은 AI 기능의 증가만이 아니다. 고객 예산에서 범용 에이전트와 독립 검증 서비스가 차지하는 비중, 기존 소프트웨어를 실제로 교체하는 정도, 인프라와 산업별 서비스에 남는 이익을 함께 살펴야 한다. 이런 변화가 확인될수록 두 축 가설은 강해진다. 확인되기 전에는 유용한 시나리오 중 하나로 두는 편이 타당하다."
        ]
      },
      {
        title: "더 설명력 있는 가설은 무엇인가",
        paragraphs: [
          "대안은 AI 시대의 IT 생태계를 자원 공급, 기능 실행, 업무 통합과 운영, 신뢰와 책임이 겹치는 구조로 보는 것이다. 이는 산업이 반드시 네 개로 나뉜다는 새로운 예언이 아니다. 같은 기업이 여러 역할을 맡을 수 있음을 인정하면서, 각 역할에서 무엇이 부족하고 어떤 대가를 받을 수 있는지 따로 살펴보자는 분석 틀이다.",
          "이 틀에서는 AI가 구현 비용을 낮추더라도 모든 시장이 같은 방향으로 움직일 필요가 없다. 대체하기 쉬운 기능에서는 가격 경쟁이 심해질 수 있다. 확보하기 어려운 자원이나 복잡한 현장 운영, 독립적인 결과 보증에서는 다른 경쟁이 남을 수 있다. 어느 쪽이 커질지는 기술 발전뿐 아니라 고객의 구매 결정과 책임 배분에 달려 있다.",
          "IT의 역할이 AI 활용과 AI 규제, 두 영역으로 정리될 것이라는 전망에는 동의한다. 다만 그 두 영역이 각각 하나의 시장을 이루거나 기업들이 어느 한쪽에만 속할 것이라고 단정하기는 어렵다. 두 영역이라는 큰 구분과 그 안에서 여러 전문 사업이 공존하는 구조는 양립할 수 있다. 미래의 산업 구조를 이해하려면 그 구분 위에서 더 구체적으로 물어야 한다. 쉬워진 사용 뒤에서 여전히 어려운 일은 무엇이며, 고객은 그 일을 누가 맡아 주기를 원하는가. 그 질문이 새로운 사업의 경계를 드러낼 것이다."
        ]
      }
    ]
  },
  { slug: "the-quiet-craft", title: "The quiet craft of making things simple", excerpt: "Simplicity isn’t where a project begins. It’s what remains after the hard decisions and careful edits.", category: "Engineering", date: "August 12, 2026", isoDate: "2026-08-12", readTime: "4 min", sections: [
    { title: "Simple is something you arrive at", paragraphs: ["A first draft of a system is usually a map of everything we don’t understand yet. There are extra switches, provisional names, and abstractions that promise to be useful later. That isn’t a failure. It is part of finding the shape of the problem.", "The mistake is treating that first shape as permanent. Simplicity arrives through a second pass: looking at what the system actually needs to do, and removing the parts that only describe what it might do someday."] },
    { title: "Make the ordinary path obvious", paragraphs: ["I try to start with a question: can someone follow the most common request without jumping between six files? A small amount of repetition can be a good trade if it makes the answer easier to find.", "Give the important operations plain names. Put related decisions close together. Keep the boundary between a request, a business rule, and a storage operation visible. These are small choices, but their effect accumulates."] },
    { title: "Leave room for the next person", paragraphs: ["A good explanation is a useful design test. If I need a long preamble to explain why a component exists, I may have hidden too much context inside it. Sometimes the fix is a comment. Sometimes it is deleting the component.", "The next person is often me, three months later. I want to leave that person a system with a few clear rules and an honest account of its trade-offs. That is the quiet work: editing until the essential decisions are easy to see."] },
  ] },
  { slug: "a-writing-habit", title: "Building a writing habit that survives busy weeks", excerpt: "A small system for capturing ideas and publishing without waiting for perfect conditions.", category: "Process", date: "August 7, 2026", isoDate: "2026-08-07", readTime: "3 min", sections: [
    { title: "Lower the cost of starting", paragraphs: ["An empty page asks for too many decisions at once. What is the subject? Who is it for? How long should it be? I find it easier to collect small observations while working, before they need to become an article.", "One surprising error message, one useful question, one explanation that finally made sense: each is enough for a note. Capture the detail while it is still specific."] },
    { title: "Separate collecting from editing", paragraphs: ["Collecting is generous. Editing is selective. Doing both at the same time makes every sentence feel like a commitment. A notebook gives unfinished thoughts a place to wait.", "When there is time to write, choose one note and explain what changed in your understanding. Start with the concrete problem. Show the useful detail. Stop when the explanation is complete."] },
    { title: "Let small pieces count", paragraphs: ["A habit that only works on a quiet weekend is a fragile habit. A short, accurate explanation can be more useful than an ambitious essay that never leaves the drafts folder.", "The goal is not to publish everything. It is to keep noticing, and to give the observations worth keeping a little more shape."] },
  ] },
  { slug: "why-ktor", title: "Why I reached for Ktor on my next side project", excerpt: "A small backend, a familiar language, and just enough structure to keep moving.", category: "Kotlin", date: "July 29, 2026", isoDate: "2026-07-29", readTime: "3 min", sections: [
    { title: "Start with the size of the problem", paragraphs: ["A personal blog needs a modest backend. It needs a few clear endpoints, predictable authentication, and a development loop that makes changes easy to inspect. I wanted the code to stay close to those requirements.", "Ktor fits the way I like to work in Kotlin: explicit routes, small modules, and room to choose the pieces a project actually needs."] },
    { title: "Keep the boundary understandable", paragraphs: ["In this project, the frontend owns the reading experience and the backend owns authentication. That boundary makes it easier to reason about both. The login form sends a request, the API validates it, and the frontend handles the result.", "The useful part is not the number of frameworks involved. It is being able to describe the contract between them without explaining the whole application."] },
    { title: "Choose trade-offs deliberately", paragraphs: ["A small framework still asks you to make decisions. Error responses, configuration, and deployment do not design themselves. That is a reasonable trade when the scope is clear and the choices are documented.", "I am choosing a tool for this project, not declaring a winner for every backend. Familiarity and a clear fit matter more than collecting features I do not need yet."] },
  ] },
  { slug: "boring-architecture", title: "The boring architecture is usually the good one", excerpt: "Clear boundaries, fewer abstractions, and systems you can still explain six months later.", category: "Engineering", date: "July 18, 2026", isoDate: "2026-07-18", readTime: "3 min", sections: [
    { title: "Optimize for understanding", paragraphs: ["The most useful architecture is often the one that makes an ordinary change unsurprising. You know where the request enters, where the decision happens, and where the data goes.", "A diagram with fewer boxes is not automatically simpler. The question is whether those boxes correspond to real responsibilities, and whether their connections are easy to follow."] },
    { title: "Wait for a real pattern", paragraphs: ["It is tempting to build a flexible layer before there is anything concrete to vary. But imagined requirements are poor evidence. A second real use case teaches more than a dozen hypothetical ones.", "Keep the first version direct. When repetition reveals a stable concept, extract that concept and give it a name that explains its purpose."] },
    { title: "Write down the reason", paragraphs: ["Code shows what a system does. A short note can explain why an otherwise reasonable alternative was not chosen. Record the constraint, the decision, and what would cause you to revisit it.", "Boring architecture is not a lack of care. It is care directed toward the people who will operate, change, and understand the system after the novelty wears off."] },
  ] },
];
