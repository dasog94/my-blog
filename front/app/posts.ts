import { openLlmOpenCloud } from "./articles/open-llm-open-cloud";
import { seoulLowRiseHomes } from "./articles/seoul-low-rise-homes";
import { whyWallStreetFearsAi } from "./articles/why-wall-street-fears-ai";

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
    headingLevel?: 3;
    paragraphs: string[];
    sources?: Source[];
    table?: { headers: string[]; rows: [string, ...(string | Source[])[]][] };
  }[];
};

export const posts: Post[] = [
  openLlmOpenCloud,
  whyWallStreetFearsAi,
  {
    "slug": "technology-capitalism-real-economy",
    "title": "기술 자본주의는 무엇을 효율화해야 하는가",
    "excerpt": "노동의 대체를 넘어 경제적 제약 자체를 완화하고, 과점적 권력 아래에서도 생산자와 소비자의 이익과 창조적 파괴를 확대하는 기술 자본주의를 논한다.",
    "category": "Economy",
    "date": "November 29, 2026",
    "isoDate": "2026-11-29",
    "readTime": "12 min",
    "language": "ko",
    "sections": [
      {
        "title": "자본주의의 발전과 효율화",
        "paragraphs": [
          "빅테크와 AI 기업을 둘러싼 금융시장의 움직임을 금융 자본주의에서 기술 자본주의로의 헤게모니 변화라는 관점에서 바라볼 수 있다. 그러나 주가 하락만으로 금융권의 의도적인 견제를 입증할 수는 없다. 이번 글에서는 그 가설에서 한 걸음 더 나아가 새로운 경제질서가 무엇을 효율화해야 하는지 논하고자 한다.",
          "기술과 사상의 발전을 관통하는 중요한 동력 중 하나는 효율화다. 효율화는 단순히 노동이나 생산비용을 줄이는 것이 아니다. 경제활동에 필요한 정보, 거래, 협력, 위험 관리, 투명성, 권력에 대한 견제와 검증까지 포함한다. 이러한 기능을 제거하는 것이 아니라 제대로 작동하는 데 필요한 비용을 줄이는 것이 시스템 전체의 효율화다.",
          "산업 자본주의는 기계와 에너지를 통해 물리적 생산의 제약을 완화했다. 금융 자본주의는 신용과 자본시장을 통해 자본 축적의 시간적 제약을 완화했다. 은행 대출이 예금을 창출하고 미래 소득을 바탕으로 현재의 투자가 가능해지면서, 충분한 자본을 먼저 축적하지 않아도 생산활동을 시작할 수 있게 되었다. 이는 실물 없는 무제한의 부 창출이 아니라 미래의 생산 가능성을 현재의 경제활동과 연결하는 것이다.",
          "이 세 체제는 서로 배타적인 역사적 단계가 아니다. 각각의 핵심적인 경제 기능과 권력의 원천을 비교하기 위한 분석적 구분이다."
        ],
        "sources": [
          {
            "title": "Bank of England — Money creation in the modern economy (2014)",
            "url": "https://www.bankofengland.co.uk/quarterly-bulletin/2014/q1/money-creation-in-the-modern-economy"
          }
        ]
      },
      {
        "title": "화이트칼라 노동의 대체는 산업 자본주의의 연장이다",
        "paragraphs": [
          "AI가 개발자, 회계사, 분석가의 업무를 대체하는 것은 기술적 혁신이다. 그러나 자본을 투입해 노동을 대체하고 생산비용을 낮추는 경제적 원리는 산업혁명과 다르지 않다. 육체노동에서 지적 노동으로 대상이 바뀌었을 뿐이다.",
          "기술 자본주의가 이러한 노동 대체에만 집중한다면 소수의 기술 소유자와 경제적 자율성을 잃은 다수의 노동자로 양분되는 초기 산업 자본주의의 계급 구조에 가까워질 수 있다. 기술은 발전했지만 경제적 관계는 퇴보하는 역설이다.",
          "도의적으로 인간은 비용 요소에 그치지 않는다. 공리적으로도 개별 기업의 비용 감소가 사회 전체의 후생 증가와 일치하지는 않는다. 실업, 소득 불안정, 재교육 비용과 구매력 감소까지 고려해야 한다. 반대로 절감된 비용이 가격 인하, 노동시간 단축, 새로운 소득 기회로 전달된다면 노동 자동화는 사회적 이익이 될 수 있다.",
          "경제체제의 관점에서도 기존 기업에 자본과 기술이 집중되고 새로운 경쟁자가 진입하기 어려워진다면 창조적 파괴가 둔화될 수 있다. 따라서 노동 대체는 기술 자본주의의 수단일 수 있으나 그 질적 발전을 정의하는 핵심은 아니다."
        ],
        "sources": [
          {
            "title": "Acemoglu & Restrepo — Automation and New Tasks (2019)",
            "url": "https://www.nber.org/papers/w25684"
          },
          {
            "title": "Aghion et al. — Competition and Innovation: An Inverted-U Relationship",
            "url": "https://www.nber.org/papers/w9269"
          }
        ]
      },
      {
        "title": "권력의 비대칭성과 과점은 존속할 수 있다",
        "paragraphs": [
          "기술의 대중화가 기술 소유권의 대중화를 의미하지는 않는다. 수많은 개인과 중소기업이 AI를 활용하더라도 그 기반인 반도체, 클라우드, 모델과 데이터가 소수 기업에 집중된다면 권력의 비대칭성은 존속한다.",
          "이 글은 비대칭적 권력구조가 지속된다는 현실주의적 전제를 채택한다. 과점이 영원히 불변한다는 경제 법칙을 주장하는 것은 아니다. 과점의 정도와 구성은 달라질 수 있고, 기술적 접근성이 높아져도 소유권은 집중될 수 있다.",
          "따라서 권력의 완전한 분산을 기술 자본주의의 성공 조건으로 삼기보다 권력의 고착을 줄이는 데 주목해야 한다. 기존 권력자가 지속적으로 도전받을 수 있는 경합 가능성, 거래 상대를 변경할 수 있는 선택권, 독립적인 견제와 검증 능력이 중요하다."
        ]
      },
      {
        "title": "금융 자본주의의 실물경제적 수익 원천",
        "paragraphs": [
          "금융 자본주의의 수익을 규모의 경제에만 한정할 수 없다. 금융기관뿐 아니라 금융 자본을 통해 조직된 기업은 생산능력의 확대, 미래 가치의 실현, 경제활동에서 발생한 가치의 포획을 통해 수익을 얻는다.",
          "아래의 아홉 가지는 이번 논의를 위한 분석적 분류다. 각 수단은 서로 겹칠 수 있으며 금융 자본주의에만 고유한 것도 아니다. 특히 위험 부담, 신용 공급, 중개, 혁신에 대한 정당한 대가와 시장지배력을 이용한 비생산적 지대는 구분해야 한다."
        ],
        "table": {
          "headers": [
            "수익 원천",
            "작동 방식",
            "실물경제 사례"
          ],
          "rows": [
            [
              "규모의 경제",
              "생산량 증가에 따른 단위 비용 감소",
              "대형 제조공장"
            ],
            [
              "범위의 경제",
              "공통 인프라를 여러 사업에 활용",
              "복합 유통기업"
            ],
            [
              "신용과 시간",
              "미래 소득을 현재로 연결",
              "주택담보대출, 할부"
            ],
            [
              "위험 인수",
              "위험의 부담과 분산에 대한 대가",
              "보험, 보증"
            ],
            [
              "자원 배분",
              "사업의 가능성을 평가하고 투자",
              "벤처 투자"
            ],
            [
              "정보 비대칭",
              "정보 제공 및 분석 우위의 수익화",
              "자산 평가"
            ],
            [
              "거래 중개",
              "거래 연결과 접근 경로의 통제",
              "유통 플랫폼"
            ],
            [
              "희소자원과 권리",
              "자원 및 권리의 이용 대가",
              "임대, 특허"
            ],
            [
              "시장지배력",
              "가격 결정권과 협상력의 활용",
              "과점, 수수료"
            ]
          ]
        }
      },
      {
        "title": "규모의 경제와 범위의 경제: 소유의 집중에서 기능의 공유로",
        "paragraphs": [
          "규모의 경제 자체는 긍정적이다. 문제는 규모를 확보한 기업이 생산비 절감보다 경쟁 제한과 시장지배력 유지에서 더 큰 수익을 얻을 수 있다는 점이다. 생산비가 줄어도 가격이 떨어지지 않거나 절감분이 지대로 흡수될 수 있다.",
          "AI와 공유 인프라를 이용하면 독립적인 중소 제조기업들이 공동 구매, 수요 예측, 물류, 회계, 품질 검증을 함께 수행할 수 있다. 범위의 경제 역시 하나의 기업이 모든 사업을 소유하지 않고 공통 기능을 공유하는 형태로 일부 실현할 수 있다. 물리적 설비의 규모 효과까지 모두 대체할 수는 없지만, 조직을 확대해야만 확보할 수 있었던 효율의 일부를 분리할 수 있다.",
          "생산자는 고정비와 운영비를 줄이고 소비자는 다양한 공급자와 상품을 선택할 수 있다. 절감된 비용이 가격에 반영되려면 공급자 간 경쟁과 플랫폼 전환 가능성이 유지되어야 한다."
        ]
      },
      {
        "title": "신용과 시간: 자본 조달의 효율화",
        "paragraphs": [
          "금융은 미래 소득을 현재의 구매력으로 연결한다. 대출의 대가에는 자금조달 비용과 신용 위험, 심사비용, 이윤 등이 포함된다. AI는 사업 전망과 현금흐름 분석, 금융상품 비교, 심사 업무를 개선하여 정보 부족과 행정비용에서 발생하는 부담을 줄일 수 있다.",
          "생산자는 실제 사업 가능성에 근거한 자본 조달 기회를 얻고, 소비자는 총 금융비용과 계약 조건을 비교하기 쉬워진다. 다만 실제 부도 위험과 자본의 기회비용은 사라지지 않으며, 불투명한 자동 평가가 새로운 차별을 초래할 가능성도 있다."
        ]
      },
      {
        "title": "위험 인수: 위험을 분산하는 것에서 위험 자체를 줄이는 것으로",
        "paragraphs": [
          "보험은 사고 이후의 경제적 손실을 분산하는 중요한 기능을 수행한다. 기술은 여기에 사고 자체를 예방하는 기능을 더할 수 있다. 건물의 화재 위험을 실시간으로 탐지하고, 공장 설비의 이상징후를 분석하여 고장을 미리 방지하는 방식이다.",
          "사고의 위험이 실제로 감소한다면 생산자는 설비 손실과 사업 중단 비용을 줄이고, 소비자는 더 안전한 재화와 서비스를 이용할 수 있다. 보험료 인하 가능성도 생긴다. 보험의 기능을 제거하는 것이 아니라 보험이 대응하는 실물경제적 제약 자체를 완화하는 것이다."
        ]
      },
      {
        "title": "자원 배분: 금융수익과 실물경제적 효용의 간극",
        "paragraphs": [
          "금융적 수익이 높다고 반드시 실물경제적 효용이 큰 것은 아니다. 기존 주택을 매입해 가격 상승을 기다리는 투자와 실제 수요에 맞는 주택을 신규 공급하는 투자는 실물경제에 서로 다른 영향을 준다.",
          "AI는 지역별 주거 수요, 공실률, 건설비용, 교통 접근성 등을 분석하거나 제조기업의 주문과 유휴 생산능력을 연결할 수 있다. 생산자는 투자 실패와 재고의 부담을 줄이고, 소비자는 실제 수요에 더 부합하는 공급을 기대할 수 있다. 다만 금융수익 극대화만을 목표로 설정하면 기술은 기존의 배분 문제를 강화할 수도 있다."
        ]
      },
      {
        "title": "정보 비대칭과 거래 중개: 거래 당사자의 선택권",
        "paragraphs": [
          "중개자는 상품 탐색, 계약, 결제, 물류, 품질 보증이라는 실질적인 가치를 제공한다. 그러나 고객 접근 경로를 장악한 중개자는 거래 당사자의 전환이 어렵다는 점을 활용해 수익을 높일 수도 있다.",
          "농산물 생산자가 AI를 통해 식당과 소매점의 수요를 분석하고 복수의 판매 경로를 비교할 수 있다면 특정 유통망에 대한 의존도를 낮출 수 있다. 소비자 역시 중고차의 사고 이력과 예상 수리비, 보험의 면책 조항과 가격을 비교하는 데 도움을 받을 수 있다.",
          "이러한 효율화가 실현되면 생산자는 고객 확보 비용과 수수료를 줄이고 소비자는 탐색 비용과 불합리한 가격 지불을 줄일 수 있다. 물류와 품질 보증을 비롯한 실제 중개 기능은 여전히 필요하며, 데이터의 신뢰성과 접근성이 전제되어야 한다."
        ]
      },
      {
        "title": "희소자원과 권리: 소유의 확대에서 활용률의 향상으로",
        "paragraphs": [
          "토지, 차량, 설비, 물류창고 등 희소한 자원의 소유는 중요한 수익 원천이다. 기술 자본주의는 소유권을 반드시 분산하지 않더라도 자원의 이용 효율을 높여 실질적인 희소성을 완화할 수 있다.",
          "유휴 공장 설비의 공동 활용, 물류창고의 공간 배분, 전력 수요와 공급의 조정은 이미 존재하는 자원으로 더 많은 수요를 충족시키는 접근이다. 생산자는 추가 설비 투자를 줄이고 소비자는 공급 부족과 비용 상승의 부담을 완화할 수 있다. 단, 절약된 자원이 독점적 임대료로 흡수되지 않아야 한다."
        ]
      },
      {
        "title": "시장지배력: 권력의 제거보다 경합 가능성과 검증",
        "paragraphs": [
          "과점적 지위가 반드시 비효율을 뜻하지는 않는다. 대규모 연구개발과 기반시설에는 상당한 자본과 수익이 필요하다. 문제는 시장지배력이 고착되어 경쟁자가 도전하기 어려워지는 것이다.",
          "AI는 계약 분석, 데이터 이전, 시스템 전환, 대체 공급업체 탐색의 비용을 낮출 수 있다. 중소기업이 특정 클라우드나 물류기업의 가격 인상에 대응해 다른 공급자로 이동하기 쉬워진다면 기존 기업의 지위가 유지되더라도 협상력은 달라진다.",
          "감사, 허위 광고 탐지, 불공정 계약 검토, 가격 담합의 이상징후 분석에도 기술을 활용할 수 있다. 그러나 감시 수단이 감시 대상에 종속되거나 AI의 판단이 불투명하면 견제 기능은 약해진다. 독립적 감사, 정보 접근권, 개인정보 보호, 이의제기 절차 역시 효율화의 필수 요소다."
        ]
      },
      {
        "title": "효율화의 성과는 누구에게 돌아가는가",
        "paragraphs": [
          "생산비용이 줄어들고 거래가 빨라져도 그 성과가 모두 기술 플랫폼의 수익으로 귀속된다면 실물경제의 생산자와 소비자가 얻는 혜택은 제한된다. 다음 표는 기술적 효율이 경쟁과 적절한 제도적 조건 아래 전달될 때 기대할 수 있는 효과를 정리한 것이다."
        ],
        "table": {
          "headers": [
            "효율화 대상",
            "생산자의 이익",
            "소비자의 이익"
          ],
          "rows": [
            [
              "규모·범위의 경제",
              "고정비와 운영비 절감",
              "가격 인하와 상품 다양성"
            ],
            [
              "신용",
              "조달 및 심사 부담 감소",
              "금융상품 선택권"
            ],
            [
              "위험",
              "자산 손실과 중단 비용 감소",
              "안전성과 보험비용 개선 가능성"
            ],
            [
              "자원 배분",
              "과잉투자와 재고 감소",
              "수요에 맞는 공급"
            ],
            [
              "정보",
              "품질에 기반한 평가",
              "합리적인 구매 판단"
            ],
            [
              "중개",
              "수수료와 고객 확보 비용 감소",
              "탐색 및 거래비용 감소"
            ],
            [
              "희소성",
              "유휴자원 활용과 투자비 절감",
              "실질 공급능력 확대"
            ],
            [
              "시장지배력",
              "거래 상대 선택과 협상력",
              "전환 가능성과 권익 보호"
            ]
          ]
        }
      },
      {
        "title": "새로운 기술 자본가도 기존의 비효율을 수익화할 수 있다",
        "paragraphs": [
          "기존 유통 플랫폼의 권력이 약화되더라도 AI 에이전트가 새로운 유통 플랫폼이 된다면 같은 문제가 반복될 수 있다. 수수료를 많이 지불하는 기업의 상품을 우선 추천하거나 소비자의 최대 지불 의사를 분석해 가격을 차별화한다면 기술은 정보 비대칭을 오히려 강화할 수 있다.",
          "기술 자본주의가 질적으로 발전하려면 기존의 지대를 금융 자본가에서 기술 자본가로 이전하는 데 그쳐서는 안 된다. 경쟁 가능한 인터페이스, 데이터 이동성, 이해관계의 공개, 독립적인 검증과 책임 있는 운영이 있어야 효율의 성과가 실물경제에 전달될 가능성이 높아진다."
        ]
      },
      {
        "title": "결론: 자본주의의 자기혁신 능력을 효율화하다",
        "paragraphs": [
          "산업 자본주의는 생산의 물리적 제약을 완화했고, 금융 자본주의는 자본의 시간적 제약과 위험을 다루는 능력을 발전시켰다. 기술 자본주의는 생산과 소비 사이의 정보, 거래, 협력, 위험, 희소성, 권력 고착의 비용을 줄일 잠재력을 가지고 있다.",
          "금융 자본주의가 경제적 제약을 완화하는 기능을 발전시켰다면 기술 자본주의는 경제적 제약 자체를 줄이는 데까지 나아갈 수 있다. 물론 금융 역시 위험을 예방하고 정보를 개선해 왔으며 기술기업 역시 지대를 추구할 수 있다. 이 구분은 두 체제의 절대적인 차이가 아니라 지향해야 할 발전 방향이다.",
          "권력의 비대칭성이 남더라도 새로운 경제 주체가 기존 질서에 도전할 수 있고, 잘못된 권력 행사를 검증하고 수정할 수 있으며, 생산자와 소비자가 기술적 효율의 성과를 실제로 누릴 수 있다면 창조적 파괴는 더욱 활성화될 수 있다.",
          "기술 자본주의의 성숙은 얼마나 많은 노동을 제거했는가가 아니라 얼마나 많은 경제적 제약을 완화했으며 그 성과를 얼마나 실물경제에 전달했는가로 평가되어야 한다. 기술 자본주의의 궁극적인 효율화 대상은 노동만이 아니라 자본주의의 자기혁신 능력 그 자체다."
        ]
      }
    ]
  },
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
