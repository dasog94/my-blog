import type { Post } from "../posts";

export const openLlmOpenCloud: Post = {
  slug: "open-llm-open-cloud",
  title: "오픈 LLM과 오픈 클라우드는 어떻게 반도체 기업의 빅테크 의존도를 낮추고 협상력을 높이는가",
  excerpt: "삼성전자와 SK하이닉스가 오픈 LLM과 오픈 클라우드로 HBM 판로를 넓히면 소수 빅테크의 주문에 덜 의존할 수 있다. 새 고객의 주문이 최소 구매량과 증설 비용을 협상할 때 어떻게 힘이 되는지 살펴본다.",
  category: "Economy",
  date: "December 20, 2026",
  isoDate: "2026-12-20",
  readTime: "8 min",
  language: "ko",
  sections: [
    {
      title: "",
      paragraphs: [
        "빅테크 고객이 내년에는 고대역폭 메모리(HBM)가 두 배로 필요하다며 증설을 요청했다고 하자. 정작 몇 개를 살지는 내년에 정하겠다고 한다. 이 말을 믿고 지금 생산라인을 늘려도 될까.",
        "고객은 수요가 예상에 못 미치면 발주를 미룰 수 있다. 반도체 회사는 새 설비를 놀리는 동안에도 감가상각비를 부담한다. 최소 구매량을 보장해 달라고 요구할 때 힘이 되는 건 그 고객이 거절해도 생산라인을 채워 줄 다른 주문이다.",
        "나는 삼성전자와 SK하이닉스가 오픈 LLM과 오픈 클라우드로 그런 주문을 확보할 수 있다고 본다. 국내 AI 반도체 스타트업인 퓨리오사AI와 리벨리온이 엔비디아 GPU로 처리하던 일감을 따내면 삼성전자와 SK하이닉스도 엔비디아에 덜 의존하면서 HBM을 팔 수 있다."
      ]
    },
    {
      title: "AI를 쓰는 기업과 칩을 고르는 기업",
      paragraphs: [
        "아이폰에 들어갈 부품을 고르는 애플처럼 최종 생산자는 공급망을 주도한다. AI 산업에서는 모델 제공사와 대규모 데이터센터를 운영하는 하이퍼스케일러도 그만큼 큰 영향력을 갖는다.",
        "클로드를 만든 앤트로픽은 아마존웹서비스(AWS)의 차세대 AI 가속기 트레이니움 개발에 참여했다. 두 회사가 2025년 가동한 프로젝트 레이니어에는 트레이니움2가 약 50만 개 들어갔다. 이 장비에서 클로드를 쓰는 기업이 백 곳 늘어도 칩을 고른 곳은 여전히 두 회사다.",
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
        "한 정비 업체가 공장에 3년간 고정 요금으로 설비 정비용 AI를 공급하기로 했다. 계약 첫해에 모델 제공사가 API 요금을 올리면 답변 한 건당 이익이 줄어든다. 정비 업체는 가중치를 내려받아 상업적으로 운영할 수 있는 오픈 LLM을 골라 클라우드 회사 세 곳에 견적을 요청한다.",
        "“지난 3년 치 정비 기록과 기사별 열람 권한도 그대로 옮길 수 있습니까?” 가장 싼 견적을 낸 회사에 먼저 물어볼 질문이다. 검색 기능과 권한을 다시 만드는 데 1년 치 절감액이 들 수도 있다. 데이터와 설정을 옮겨 다른 회사 장비에서 같은 서비스를 복구할 수 있느냐가 내가 생각하는 오픈 클라우드의 기준이다.",
        "견적서 세 장을 나란히 놓아 보자. 요금은 제각각인데 GPU는 모두 엔비디아 H100이다. 정비 업체가 처음부터 이 제품을 지정했기 때문이다. 왜 스스로 선택지를 좁혔을까.",
        "엔비디아는 GPU를 설계하고 생산은 파운드리에 맡긴다. 개발자에게는 CUDA라는 개발 플랫폼을 제공해 왔고, 자체 모델 네모트론의 가중치도 공개했다. 정비 업체가 H100에서 네모트론과 엔비디아의 추론 소프트웨어 NIM으로 성능을 검증했다면, 다른 장비로 옮길 때 코드를 손보고 시험을 반복해야 한다. 나는 여기에 엔비디아가 모델까지 공개하는 이유가 있다고 본다. 개발자의 첫 선택이 구매팀의 발주 조건이 된다.",
        "그렇다면 다른 가속기 업체는 어디서부터 시작해야 할까. 퓨리오사AI는 오픈AI가 공개한 gpt-oss-120b를 RNGD 두 장으로, 리벨리온은 같은 모델을 Rebel100 한 장으로 구동해 보였다. 시연에 쓴 카드 수만으로 두 제품의 성능을 비교하기는 어렵다. 정비 업체에는 교대 시간에 질문이 몰려도 제때 정확한 답을 내놓는 데 드는 비용이 중요하다."
      ],
      sources: [
        { title: "영국 CMA, 클라우드 전환 비용과 경쟁에 관한 조사 (2025)", url: "https://www.gov.uk/cma-cases/cloud-services-market-investigation#final-report" },
        { title: "엔비디아, 2026 회계연도 연차보고서 — 위탁 생산과 CUDA 플랫폼", url: "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm" },
        { title: "엔비디아, 네모트론 공개 모델과 NIM 배포 방식", url: "https://developer.nvidia.com/topics/ai/Nemotron" },
        { title: "퓨리오사AI, RNGD를 이용한 gpt-oss 시연 (2025)", url: "https://furiosa.ai/blog/furiosaai-and-openai-showcase-the-future-of-sustainable-enterprise-ai" },
        { title: "리벨리온, Rebel100에서 gpt-oss-120b 구동 시연", url: "https://kr.rebellions.ai/%EB%8D%B0%EC%9D%B4%ED%84%B0%EC%84%BC%ED%84%B0%ED%96%A5-%EA%B3%A0%EC%84%B1%EB%8A%A5-%EC%B6%94%EB%A1%A0%EC%9A%A9-ai%EB%B0%98%EB%8F%84%EC%B2%B4-rebel100-%EC%B5%9C%EC%8B%A0-%EB%A6%AC%EC%A6%88/" }
      ]
    },
    {
      title: "삼성전자와 SK하이닉스가 직접 모델을 만든다면",
      paragraphs: [
        "HBM은 가속기와 한 패키지에 들어간다. 완성된 GPU에서 메모리만 바꾸기 어려우니, 메모리 기업은 칩 설계 단계부터 자사 HBM을 쓸 이유를 보여 줘야 한다. 나는 삼성전자와 SK하이닉스가 각자의 HBM에 맞춘 오픈 LLM을 직접 개발하고 가속기 업체와 함께 성능을 검증할 것을 제안한다.",
        "시험 기준은 공장과 맺은 계약에서 가져오자. “아침 8시에 교대 기사 50명이 동시에 질문해도 100건 중 95건은 3초 안에 답변을 시작해야 합니다.” 질문 앞에 같은 매뉴얼이 반복되면 모델은 앞서 계산한 값을 KV 캐시라는 임시 저장 공간에 남겨 재사용할 수 있다. 이 캐시가 차지하는 용량과 읽기 속도에 따라 장비 한 대가 감당할 인원이 달라진다.",
        "삼성전자는 AMD의 MI455X용 HBM4 우선 공급업체로 지정됐다. 이 GPU에서 가중치와 캐시의 정밀도를 낮춰 몇 명을 더 응대할 수 있는지 시험하고, AMD의 ROCm에서 실행할 코드를 공개할 수 있다. 브로드컴과 맞춤형 칩 설계에 협력하기로 한 SK하이닉스는 캐시 공유 범위가 다른 모델들을 시험해 필요한 HBM 용량과 대역폭을 제안할 수 있다."
      ],
      sources: [
        { title: "삼성전자, CXL 메모리를 이용한 KV 캐시 확장 실험", url: "https://semiconductor.samsung.com/kr/news-events/tech-blog/breaking-ai-memory-limits-with-cxl-memory-pooling/" },
        { title: "삼성전자, AMD 인스팅트 MI455X용 HBM4 공급 협력 (2026)", url: "https://news.samsung.com/kr/%EC%82%BC%EC%84%B1%EC%A0%84%EC%9E%90%C2%B7amd-%EC%B0%A8%EC%84%B8%EB%8C%80-ai-%EB%A9%94%EB%AA%A8%EB%A6%AC-%EC%86%94%EB%A3%A8%EC%85%98-%ED%98%91%EB%A0%A5-%ED%99%95%EB%8C%80" },
        { title: "AMD, ROCm과 vLLM에서 가중치와 KV 캐시의 정밀도 조정", url: "https://rocm.blogs.amd.com/artificial-intelligence/vllm-optimize/README.html" },
        { title: "SK하이닉스, 브로드컴과 맞춤형 AI 칩 설계 협력 (2026)", url: "https://news.skhynix.co.kr/global-bigtech-ai-partnership-broadcom/" },
        { title: "에인슬리 외, 여러 연산이 키와 값을 공유하는 언어 모델의 학습 방법 (2023)", url: "https://aclanthology.org/2023.emnlp-main.298/" }
      ]
    },
    {
      title: "리벨리온과 퓨리오사AI가 H100을 대신하려면",
      paragraphs: [
        "리벨리온은 2023년 삼성전자와 리벨을 공동 개발하면서 삼성의 4나노 공정과 HBM3E를 쓰겠다고 발표했다. 퓨리오사AI의 RNGD에는 SK하이닉스의 HBM3가 들어간다. 이 협력을 정비 AI 입찰까지 넓혀 보자.",
        "삼성전자와 리벨리온은 긴 매뉴얼을 읽은 Rebel100 한 장이 몇 명의 질문에 동시에 답할 수 있는지부터 시험해 볼 수 있다. 삼성전자는 가중치와 캐시를 저장하는 데 쓰는 비트 수를 줄이고, 리벨리온은 그 형식에 맞춰 모델을 자사 칩의 실행 코드로 바꾸는 컴파일러를 손본다. 처리량은 늘었는데 비슷한 부품 번호를 혼동한다면 삼성전자가 그 사례를 모아 모델을 추가 학습한다.",
        "SK하이닉스와 퓨리오사AI는 교대 시간에 같은 매뉴얼을 반복해서 읽는 비용을 줄여 볼 수 있다. 퓨리오사AI가 매뉴얼의 캐시를 여러 질문에 재사용하도록 추론 소프트웨어를 조정하면 SK하이닉스는 동시 접속자 수를 늘리면서 HBM 점유량과 초당 데이터 전송량을 잰다. 두 회사는 이 결과로 다음 칩에 메모리를 더 실을 때와 전송 속도를 높일 때의 효과를 비교할 수 있다.",
        "삼성SDS는 2026년 7월 RNGD를 한 장부터 빌려 쓰는 상품을 내놨다. 독립 클라우드 업체가 두 스타트업의 칩을 시간 단위로 빌려주면 정비 업체도 서버를 사기 전에 성능을 확인할 수 있다. 이때 두 개발팀은 모델의 상업적 이용을 허용하고, 기존 서비스에서 쓰던 요청 형식을 그대로 받을 수 있도록 실행 코드와 설정을 함께 공개한다.",
        "정비 업체는 지난달 교대 시간에 들어온 질문에서 식별 정보를 지우고 H100과 두 국산 가속기에 같은 순서와 간격으로 보낸다. 정확도와 응답 시간 기준을 통과한 구성끼리 전기료와 이전 비용까지 합친 정답 한 건당 비용을 비교한다. 국산 칩이 유리한 공장부터 추론을 옮기면 다음 견적 요청서에서 H100을 지울 수 있다."
      ],
      sources: [
        { title: "리벨리온, 삼성전자와 리벨 공동 개발 및 HBM3E 적용 계획 (2023)", url: "https://jp.rebellions.ai/newsroom/rebellions-and-samsung-electronics-partner-to-target-the-emerging-generative-ai-market-with-next-generation-ai-chip-co-development/" },
        { title: "퓨리오사AI, RNGD 양산과 SK하이닉스 공급망 협력 (2026)", url: "https://furiosa.ai/blog/rngd-enters-mass-production-the-high-performance-ai-accelerator-for-any-data-center" },
        { title: "연합뉴스, RNGD의 SK하이닉스 HBM3 탑재와 차세대 가속기 개발 (2026)", url: "https://www.yna.co.kr/view/AKR20260528119900017" },
        { title: "삼성SDS, 국산 AI 가속기 구독 서비스 출시 (2026)", url: "https://www.samsungsds.com/kr/news/npu-260720.html" }
      ]
    },
    {
      title: "공장 열 곳이 계약하면 HBM은 얼마나 팔릴까",
      paragraphs: [
        "모델을 만든 회사가 서버 운영까지 맡을 필요는 없다. 2025년 가비아와 베슬AI가 공공기관 전용 플랫폼을 출시할 때도 독립 클라우드 기업인 가비아가 인프라를, AI 스타트업인 베슬AI가 모델 학습과 배포 기술을 맡았다.",
        "삼성전자가 정비 기록을 외부로 보낼 수 없는 공장에 자사 모델과 HBM을 갖춘 전용 서버를 직접 판다고 하자. 여러 지역에 공장을 둔 제조사에는 SK하이닉스가 독립 클라우드 업체와 손잡고 교대 시간대의 처리 용량을 월 단위로 팔 수도 있다.",
        "두 번째 경우를 계산해 보자. 공장 열 곳이 50명분씩 예약하고 교대 시간이 최대 네 곳까지 겹치면 동시에 200명을 감당해야 한다. 서버 한 대가 25명을 맡는다면 예비 장비를 빼고 여덟 대가 필요하다. 클라우드 업체가 이미 여섯 대를 갖고 있다면 새로 살 서버는 두 대다.",
        "이 두 서버에 RNGD를 네 장씩 넣는다고 가정해 보자. RNGD 한 장에는 HBM3가 두 묶음 들어가니 여덟 장에 필요한 물량은 16묶음이다. 그런데 퓨리오사AI가 보유한 카드로 납품하면 당장 새로 팔리는 HBM은 없다.",
        "여덟 장 중 네 장을 새로 만들고 여기에 쓸 HBM3를 모두 SK하이닉스에서 사기로 계약한다면 확정 주문은 여덟 묶음이다. 삼성전자와 리벨리온도 클라우드 업체의 장기 예약을 근거로 분기별 최소 구매량을 정할 수 있다. 리벨리온이 최소 물량을 보장하는 대신 삼성전자는 신제품 출시일에 맞춰 HBM을 공급하기로 약속하는 식이다."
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
        "3년 뒤 공장이 재계약 조건을 하나 더 내건다. “설비 도면과 진동 기록을 함께 읽고 고장 원인을 찾아 주세요.” 이 기능을 미국 기업의 전용 API로만 쓸 수 있다면 칩을 고를 권한도 다시 그 기업에 넘어간다. 정비 업체가 재계약에 성공해도 SK하이닉스는 다음 주문을 놓칠 수 있다.",
        "유럽과 동아시아가 미국의 AI·컴퓨팅 패권을 견제하려면 세계 최고 수준에 도전하는 프론티어 AI를 꾸준히 함께 개발해야 한다. 한국 메모리 기업도 학습 단계부터 참여해야 한다. 모델이 공개될 무렵에는 다음 가속기의 사양이 이미 정해져 있을 수 있기 때문이다.",
        "삼성전자와 프랑스 미스트랄 AI는 반도체 특화 모델을 함께 개발하기로 했다. 유럽의 HPLT와 오픈유로LLM 연구진은 AMD GPU로 학습한 언어 모델 38개와 중간 저장본을 공개했다. 유럽과 일본의 하나미 연구진은 서로의 슈퍼컴퓨터에서 기후 모의실험 결과를 비교하는 절차를 마련했다.",
        "이 경험을 살려 프랑스와 한국, 일본이 차세대 정비 AI를 함께 개발한다면 어떨까. 프랑스 팀이 학습 중인 모델의 중간 저장본을 공유하면 한국의 두 메모리 기업은 도면과 진동 기록을 처리하는 데 필요한 용량과 대역폭을 측정해 가속기 설계팀에 전달한다. 일본 팀은 시제품이 나오면 같은 자료로 정확도와 전력 소모를 비교한다.",
        "공동 모델의 가중치와 실행 코드를 공개하고 상업적 이용을 허용하면 퓨리오사AI와 리벨리온도 차세대 칩에서 이 모델을 구동해 프랑스와 일본의 독립 클라우드 업체에 제안할 수 있다. 국내 공장에서 썼던 시험 절차를 현지에서도 재현해 수주한다면 두 스타트업은 수출 물량까지 합쳐 삼성전자와 SK하이닉스에 연간 구매량을 제시할 수 있다.",
        "한 하이퍼스케일러가 양국의 서비스를 모두 운영하면 장비 구매 결정은 다시 한곳에 쏠린다. 공장은 입찰 때부터 다른 클라우드로 서비스를 옮겨 성능을 검증하고, 연구진은 다음 모델을 학습할 예산과 연산 시간을 확보해 둬야 한다."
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
        "처음의 질문으로 돌아가 보자. 내년에 HBM이 두 배로 필요하다면서 구매량은 그때 가서 정하겠다는 고객에게 나는 지금 증설을 약속하지 않겠다.",
        "특정 가속기용으로 만든 HBM은 다른 고객에게 넘기기 어렵다. 그래서 물량을 먼저 확정한 고객에게 우선권을 줄 시점은 생산라인을 늘리기 전이다. 대만 TSMC의 일부 고객도 향후 생산 물량을 확보하려고 선금을 낸다.",
        "내가 주목하는 건 퓨리오사AI와 리벨리온을 비롯해 엔비디아와 경쟁하는 업체들이 구매를 약속한 HBM 물량이다. 오픈 LLM과 오픈 클라우드를 통해 그 물량이 늘어날수록 삼성전자와 SK하이닉스는 증설을 요청한 빅테크 고객에게 이렇게 말할 힘을 얻는다.",
        "“최소 구매량을 지금 확정하고 증설비 일부를 선금으로 내시면 내년 물량을 우선 배정하겠습니다.”"
      ],
      sources: [
        { title: "TSMC, 2025년 연차보고서 — 설비 가동률과 고객 선급금", url: "https://www.sec.gov/Archives/edgar/data/1046179/000162828026025362/tsm-20251231.htm" }
      ]
    }
  ]
};
