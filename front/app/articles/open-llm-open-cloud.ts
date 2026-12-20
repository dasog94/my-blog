import type { Post } from "../posts";

export const openLlmOpenCloud: Post = {
  slug: "open-llm-open-cloud",
  title: "오픈 LLM과 오픈 클라우드는 어떻게 반도체 기업의 빅테크 의존도를 낮추고 협상력을 높이는가",
  excerpt: "삼성전자와 SK하이닉스가 오픈 LLM과 오픈 클라우드로 HBM 판로를 넓히면 소수 빅테크의 주문에 덜 의존할 수 있다. 새 고객의 주문이 최소 구매량과 증설 비용을 협상할 때 어떻게 힘이 되는지 살펴본다.",
  category: "Economy",
  date: "December 20, 2026",
  isoDate: "2026-12-20",
  readTime: "7 min",
  language: "ko",
  sections: [
    {
      title: "",
      paragraphs: [
        "빅테크 고객이 내년에는 고대역폭 메모리(HBM)가 두 배로 필요하다며 증설을 요청했다고 하자. 정작 몇 개를 살지는 내년에 정하겠다고 한다. 이 말을 믿고 지금 생산라인을 늘려도 될까.",
        "고객이 발주를 미뤄도 새 설비의 감가상각비는 반도체 회사가 부담한다. 최소 구매량을 보장해 달라고 요구할 때 힘이 되는 건 그 고객이 거절해도 생산라인을 채워 줄 다른 주문이다.",
        "나는 삼성전자와 SK하이닉스가 오픈 LLM과 오픈 클라우드로 그런 주문을 확보할 수 있다고 본다. 국내 AI 반도체 스타트업인 리벨리온과 퓨리오사AI가 엔비디아 GPU로 처리하던 일감을 따내는 과정을 따라가 보자."
      ]
    },
    {
      title: "AI를 쓰는 기업은 많아도 칩을 고르는 곳은 적다",
      paragraphs: [
        "아이폰에 들어갈 부품을 고르는 애플처럼 최종 생산자는 공급망을 주도한다. AI 산업에서는 모델 제공사와 대규모 데이터센터를 운영하는 하이퍼스케일러도 그만큼 큰 영향력을 갖는다.",
        "클로드를 만든 앤트로픽은 아마존웹서비스(AWS)의 차세대 AI 가속기 트레이니움 개발에 참여했다. 두 회사가 2025년 가동한 프로젝트 레이니어에는 트레이니움2가 약 50만 개 들어갔다. 여기서 클로드를 쓰는 기업이 백 곳 늘어도 칩을 고른 곳은 여전히 두 회사다.",
        "미국 연방거래위원회가 조사한 제휴 중에는 모델 제공사가 투자금의 상당 부분을 투자사의 클라우드에 쓰기로 한 사례도 있다. 서비스가 출시되기도 전에 어느 데이터센터로 일감이 갈지 정해진 셈이다."
      ],
      sources: [
        { title: "애플, 브로드컴과 5G 부품 다년 계약 체결 (2023)", url: "https://www.apple.com/newsroom/2023/05/apple-announces-multibillion-dollar-deal-with-broadcom/" },
        { title: "앤트로픽, AWS와 차세대 트레이니움 개발 협력 (2024)", url: "https://www.anthropic.com/news/anthropic-amazon-trainium" },
        { title: "AWS, 프로젝트 레이니어 가동과 트레이니움2 배치 규모 (2025)", url: "https://aws.amazon.com/blogs/aws/aws-weekly-roundup-project-rainier-online-amazon-nova-amazon-bedrock-and-more-november-3-2025/" },
        { title: "미국 FTC, 클라우드 기업과 AI 개발사의 제휴·투자 조사 (2025)", url: "https://www.ftc.gov/reports/ftc-staff-report-ai-partnerships-investments-6b-study" }
      ]
    },
    {
      title: "견적서 세 장에 모두 H100이 적힌 이유",
      paragraphs: [
        "한 정비 업체가 공장에 3년간 고정 요금으로 정비 AI를 공급하기로 했다. 모델 제공사가 API 요금을 올리면 답변 한 건당 이익이 줄어든다. 정비 업체는 가중치를 내려받아 상업적으로 운영할 수 있는 오픈 LLM을 골라 클라우드 회사 세 곳에 견적을 요청한다.",
        "“지난 3년 치 정비 기록과 기사별 열람 권한도 그대로 옮길 수 있습니까?” 가장 싼 견적을 낸 회사에 먼저 물어볼 질문이다. 검색 기능과 권한을 다시 만드는 데 1년 치 절감액이 들 수도 있다. 내가 생각하는 오픈 클라우드의 기준은 다른 사업자의 장비에서 데이터와 설정을 복구해 같은 서비스를 운영할 수 있느냐다.",
        "견적서 세 장을 나란히 놓아 보자. 요금은 제각각인데 GPU는 모두 엔비디아 H100이다. 정비 업체가 처음부터 이 제품을 지정했기 때문이다. 왜 스스로 선택지를 좁혔을까.",
        "엔비디아는 GPU를 설계하고 생산은 파운드리에 맡긴다. 개발 플랫폼 CUDA를 제공해 온 이 회사는 자체 모델 네모트론의 가중치도 공개했다. 정비 업체가 H100에서 네모트론과 엔비디아의 추론 소프트웨어 NIM으로 성능을 검증했다면 다른 장비로 옮길 때 시험 비용이 다시 든다. 하드웨어 회사가 모델까지 제공하면 개발자의 첫 선택이 발주 조건으로 굳어질 수 있다."
      ],
      sources: [
        { title: "영국 CMA, 클라우드 전환 비용과 경쟁에 관한 조사 (2025)", url: "https://www.gov.uk/cma-cases/cloud-services-market-investigation#final-report" },
        { title: "엔비디아, 2026 회계연도 연차보고서 — 위탁 생산과 CUDA 플랫폼", url: "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm" },
        { title: "엔비디아, 네모트론 공개 모델과 NIM 배포 방식", url: "https://developer.nvidia.com/topics/ai/Nemotron" }
      ]
    },
    {
      title: "견적 요청서에서 H100을 지우려면",
      paragraphs: [
        "리벨리온은 Rebel100 한 장으로, 퓨리오사AI는 RNGD 두 장으로 오픈AI의 공개 모델 gpt-oss-120b를 구동해 보였다. 카드 수만으로 두 제품을 비교하기는 어렵다. 정비 업체의 시험 기준은 공장과 맺은 계약에 있다.",
        "“아침 8시에 교대 기사 50명이 동시에 질문해도 100건 중 95건은 3초 안에 답변을 시작해야 합니다.”",
        "기사들이 같은 매뉴얼을 놓고 서로 다른 질문을 한다면 매번 첫 장부터 다시 읽어야 할까. 입력 첫머리에 같은 매뉴얼이 반복되면 앞서 계산한 값을 KV 캐시라는 임시 저장 공간에 남겨 재사용할 수 있다. 캐시의 크기와 읽기 속도에 따라 장비 한 대가 감당할 인원이 달라진다.",
        "삼성SDS는 2026년 7월 RNGD를 한 장부터 빌려 쓰는 상품을 출시했다. 정비 업체가 두 스타트업의 칩을 이렇게 빌릴 수 있다면 서버를 사기 전에 교대 시간의 질문을 세 장비에 같은 순서와 간격으로 보내 볼 수 있다.",
        "정확도와 응답 시간 기준을 통과한 장비끼리 전기료와 이전 비용까지 합친 정답 한 건당 비용을 비교한다. 국산 칩이 유리하다면 다음 견적 요청서에는 H100 대신 아침 8시에 지켜야 할 성능 조건을 적으면 된다."
      ],
      sources: [
        { title: "퓨리오사AI, RNGD를 이용한 gpt-oss 시연 (2025)", url: "https://furiosa.ai/blog/furiosaai-and-openai-showcase-the-future-of-sustainable-enterprise-ai" },
        { title: "리벨리온, Rebel100에서 gpt-oss-120b 구동 시연", url: "https://kr.rebellions.ai/%EB%8D%B0%EC%9D%B4%ED%84%B0%EC%84%BC%ED%84%B0%ED%96%A5-%EA%B3%A0%EC%84%B1%EB%8A%A5-%EC%B6%94%EB%A1%A0%EC%9A%A9-ai%EB%B0%98%EB%8F%84%EC%B2%B4-rebel100-%EC%B5%9C%EC%8B%A0-%EB%A6%AC%EC%A6%88/" },
        { title: "삼성전자, CXL 메모리를 이용한 KV 캐시 확장 실험", url: "https://semiconductor.samsung.com/kr/news-events/tech-blog/breaking-ai-memory-limits-with-cxl-memory-pooling/" },
        { title: "삼성SDS, 국산 AI 가속기 구독 서비스 출시 (2026)", url: "https://www.samsungsds.com/kr/news/npu-260720.html" }
      ]
    },
    {
      title: "삼성전자와 SK하이닉스가 모델 개발에 나설 이유",
      paragraphs: [
        "HBM은 가속기와 한 패키지에 들어가므로 완성된 GPU에서 메모리만 바꾸기 어렵다. 나는 삼성전자와 SK하이닉스가 자사 HBM에 맞춘 오픈 LLM을 직접 개발하고, 칩 설계 단계부터 국내 스타트업과 함께 성능을 검증할 것을 제안한다.",
        "리벨리온은 2023년 삼성전자와 리벨을 공동 개발하면서 삼성의 4나노 공정과 HBM3E를 쓰겠다고 발표했다. 두 회사가 정비 AI를 함께 만든다면 삼성전자는 가중치와 캐시의 정밀도를 낮춰 메모리를 아끼고, 리벨리온은 그 형식에 맞춰 실행 코드를 만드는 컴파일러를 손볼 수 있다. 동시 접속자는 늘어도 비슷한 부품 번호를 혼동한다면 그 사례로 모델을 추가 학습한다.",
        "퓨리오사AI의 RNGD에는 SK하이닉스의 HBM3가 들어간다. 퓨리오사AI가 여러 질문이 매뉴얼의 캐시를 공유하도록 소프트웨어를 조정하면 SK하이닉스는 동시 접속자를 늘려 가며 메모리 사용량과 초당 전송량을 잰다. 다음 칩에서 용량과 대역폭 중 어느 쪽을 늘릴지 판단할 근거가 생긴다.",
        "삼성전자는 AMD의 MI455X용 HBM4 우선 공급업체로 지정됐고 SK하이닉스는 브로드컴과 맞춤형 칩 설계에 협력하기로 했다. 모델의 상업적 이용을 허용하고 실행 코드와 시험 자료까지 공개하면 해외 파트너도 같은 시험에 참여할 수 있다.",
        "정비 업체는 지난달 교대 시간에 들어온 질문에서 식별 정보를 지우고 세 장비에 같은 순서와 간격으로 보낸다. 정확도와 응답 시간 기준을 통과한 구성끼리 전기료와 이전 비용까지 포함한 정답 한 건당 비용을 비교한다. 이 시험을 통과한 대안이 생기면 견적 요청서에서 H100을 지울 수 있다."
      ],
      sources: [
        { title: "리벨리온, 삼성전자와 리벨 공동 개발 및 HBM3E 적용 계획 (2023)", url: "https://jp.rebellions.ai/newsroom/rebellions-and-samsung-electronics-partner-to-target-the-emerging-generative-ai-market-with-next-generation-ai-chip-co-development/" },
        { title: "퓨리오사AI, RNGD 양산과 SK하이닉스 공급망 협력 (2026)", url: "https://furiosa.ai/blog/rngd-enters-mass-production-the-high-performance-ai-accelerator-for-any-data-center" },
        { title: "연합뉴스, RNGD의 SK하이닉스 HBM3 탑재와 차세대 가속기 개발 (2026)", url: "https://www.yna.co.kr/view/AKR20260528119900017" },
        { title: "AMD, ROCm과 vLLM에서 가중치와 KV 캐시의 정밀도 조정", url: "https://rocm.blogs.amd.com/artificial-intelligence/vllm-optimize/README.html" },
        { title: "에인슬리 외, 여러 연산이 키와 값을 공유하는 언어 모델의 학습 방법 (2023)", url: "https://aclanthology.org/2023.emnlp-main.298/" },
        { title: "삼성전자, AMD 인스팅트 MI455X용 HBM4 공급 협력 (2026)", url: "https://news.samsung.com/kr/%EC%82%BC%EC%84%B1%EC%A0%84%EC%9E%90%C2%B7amd-%EC%B0%A8%EC%84%B8%EB%8C%80-ai-%EB%A9%94%EB%AA%A8%EB%A6%AC-%EC%86%94%EB%A3%A8%EC%85%98-%ED%98%91%EB%A0%A5-%ED%99%95%EB%8C%80" },
        { title: "SK하이닉스, 브로드컴과 맞춤형 AI 칩 설계 협력 (2026)", url: "https://news.skhynix.co.kr/global-bigtech-ai-partnership-broadcom/" }
      ]
    },
    {
      title: "공장 열 곳이 계약하면 HBM은 얼마나 팔릴까",
      paragraphs: [
        "모델을 만든 회사가 서버까지 운영할 필요는 없다. 2025년 가비아와 베슬AI가 공공기관 전용 플랫폼을 출시할 때도 독립 클라우드 기업 가비아는 인프라를, 스타트업 베슬AI는 모델 학습과 배포 기술을 맡았다.",
        "삼성전자는 기록을 외부로 보낼 수 없는 공장에 전용 AI 서버를 직접 팔 수 있다. SK하이닉스는 독립 클라우드 업체와 손잡고 교대 시간대의 처리 용량을 월 단위로 판다고 하자.",
        "공장 열 곳이 50명분씩 예약했다. 교대 시간이 겹치는 공장이 최대 네 곳이라면 동시 접속자는 최대 200명이다. 서버 한 대가 25명을 맡는다면 예비 장비를 빼고 여덟 대가 필요하다. 운영사가 이미 여섯 대를 갖고 있다면 새로 살 서버는 두 대다.",
        "서버마다 RNGD를 네 장씩 넣고 여덟 장 중 절반을 재고로 납품한다면 퓨리오사AI가 새로 만들 카드는 네 장이다. 한 장에 HBM3가 두 묶음 들어가므로 전량을 SK하이닉스에서 새로 사기로 계약하면 확정 주문은 여덟 묶음이다.",
        "삼성전자와 리벨리온도 이런 계산을 바탕으로 계약 조건을 정할 수 있다. 리벨리온이 분기별 최소 구매량을 약속하면 삼성전자는 신제품 출시일에 맞춰 HBM을 공급하는 식이다."
      ],
      sources: [
        { title: "베슬AI, 가비아와의 역할 분담 (2025)", url: "https://vessl.ai/ko/blog/partnership-gabia-public-sector" },
        { title: "가비아, 공공기관 전용 AI 플랫폼 출시 (2025)", url: "https://www.gabia.com/gabia_notice/new_view.php?seq_no=40461" },
        { title: "퓨리오사AI, RNGD의 HBM3 구성과 대역폭", url: "https://developer.furiosa.ai/v2026.5.0b3/en/overview/rngd.html" }
      ]
    },
    {
      title: "유럽과 동아시아가 다음 모델도 함께 개발해야 하는 이유",
      paragraphs: [
        "재계약을 앞둔 공장이 조건을 하나 더 내건다. “설비 도면과 진동 기록을 함께 읽고 고장 원인을 찾아 주세요.” 이 기능을 미국 기업의 전용 API로만 쓸 수 있다면 칩을 고를 권한도 다시 그 기업에 넘어간다. 정비 업체가 재계약에 성공해도 한국 반도체 기업들은 다음 주문을 놓칠 수 있다.",
        "유럽과 동아시아가 미국의 AI·컴퓨팅 패권을 견제하려면 세계 최고 수준에 도전하는 프론티어 AI를 꾸준히 함께 개발해야 한다. 완성된 모델을 받아 볼 즈음에는 다음 가속기의 사양이 이미 정해져 있을 수 있다.",
        "삼성전자와 프랑스 미스트랄 AI는 반도체 특화 모델을 공동 개발하기로 했다. 유럽의 HPLT와 오픈유로LLM 연구진은 언어 모델 38개와 학습 중간 저장본을 공개했다. 유럽과 일본의 하나미 연구진은 양쪽 슈퍼컴퓨터에서 기후 모의실험 결과를 비교하는 절차를 마련했다.",
        "이 경험을 정비 AI에 적용해 보자. 프랑스 팀이 학습 중인 모델을 공유하면 한국 메모리 기업은 도면과 진동 기록을 처리할 때 필요한 용량과 대역폭을 측정해 가속기 설계팀에 전달한다. 일본 팀은 시제품의 정확도와 전력 소모를 비교한다.",
        "공동 모델의 가중치와 실행 코드를 공개하고 상업적 이용을 허용하면 리벨리온과 퓨리오사AI는 같은 시험 결과를 바탕으로 프랑스와 일본의 독립 클라우드 업체에도 자사 칩을 제안할 수 있다. 수주에 성공하면 수출 물량까지 합쳐 두 메모리 회사와 연간 구매량을 협상할 수 있다."
      ],
      sources: [
        { title: "삼성전자, 미스트랄 AI와 반도체 특화 모델 공동 개발 및 투자 발표 (2026)", url: "https://news.samsung.com/kr/%EC%82%BC%EC%84%B1%EC%A0%84%EC%9E%90-%EB%AF%B8%EC%8A%A4%ED%8A%B8%EB%9E%84-ai%EC%99%80-%EC%A0%84%EB%9E%B5%EC%A0%81-%ED%8C%8C%ED%8A%B8%EB%84%88%EC%8B%AD-%EC%B2%B4%EA%B2%B0" },
        { title: "오픈유로LLM·HPLT, AMD GPU로 학습한 언어 모델 38개와 중간 저장본 공개 (2025)", url: "https://openeurollm.eu/blog/hplt-oellm-38-reference-models" },
        { title: "HANAMI, 유럽과 일본의 슈퍼컴퓨터 공동 연구 성과 (2026)", url: "https://hanami-project.com/2026/11/05/hanami-presents-roadmap-for-eu-japan-supercomputing-cooperation-at-its-closing-symposium-in-finland/" }
      ]
    },
    {
      title: "증설을 결정하기 전에 받아야 할 약속",
      paragraphs: [
        "처음의 질문으로 돌아가 보자. 내년에 구매량을 정하겠다는 고객에게 나는 지금 증설을 약속하지 않겠다. 특정 가속기용으로 이미 만든 HBM은 다른 고객에게 넘기기 어렵다. 증설을 원하는 고객도 투자 위험을 분담해야 한다. 대만 TSMC의 일부 고객은 생산 물량을 확보하려고 선금을 낸다.",
        "오픈 LLM과 오픈 클라우드가 빅테크 의존도를 얼마나 낮췄는지는 엔비디아와 경쟁하는 업체들이 구매를 약속한 HBM 물량으로 가늠할 수 있다. 그 주문으로 생산라인을 채울 수 있을 때 삼성전자와 SK하이닉스는 이렇게 말할 힘을 얻는다.",
        "“최소 구매량을 지금 확정하고 증설비 일부를 선금으로 내시면 내년 물량을 우선 배정하겠습니다.”"
      ],
      sources: [
        { title: "TSMC, 2025년 연차보고서 — 설비 가동률과 고객 선급금", url: "https://www.sec.gov/Archives/edgar/data/1046179/000162828026025362/tsm-20251231.htm" }
      ]
    }
  ]
};
