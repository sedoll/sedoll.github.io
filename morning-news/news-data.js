/*!
 * 모닝 뉴스 — 날짜별 브리핑 데이터
 * ------------------------------------------------------------------
 * 새 날짜를 추가하는 방법 (매일 아침 8시 브리핑 뒤):
 *   1) 아래 issues 배열 맨 앞에 객체 하나를 새로 넣는다. (최신이 위)
 *   2) index.html 의 updatedAt 도 그 날 시각으로 고친다.
 *   3) mini-app update <id> --file mini-apps/morning-news/index.html --seen <marker>
 *   → 앞선 날짜들은 그대로 아카이브로 남고, 날짜 셀렉터에 판이 하나 늘어난다.
 *
 * 원칙: 수치는 그날 브리핑에서 확인된 기사 사실만 적는다. 추정·계산으로 만든
 * 수치를 넣지 않는다. 비율·합계가 기사에 없으면 적지 않는다.
 *
 * 차트 종류(charts[].type):
 *   diverging  : 0을 가운데 둔 수평 등락률 막대. items:[{label, v, note}]
 *   bars       : 왼쪽부터 자라는 수평 막대. groups:[{title, unit, note, items:[{label, value, note}]}]
 *   panels     : diverging 을 좌우 두 판으로. panels:[{title, unit, note, items:[{label, v, note}]}]
 *   beforeAfter: 세로 기둥 두 개 비교. before/after:{label,value,unit}, delta:"-16.7%"
 *   stats      : 숫자 지표 카드 묶음. items:[{k, v, note}]
 *   timeline   : 날짜 점 타임라인. items:[{date, title, note}]
 *   stacked    : 비중 막대 + 구성 목록. segments:[{label,value,pct}], items:[{label,value,note}]
 */
window.MORNING_NEWS = {
  updatedAt: "2026-12-12T08:00:00+09:00",
  issues: [
    {
      date: "2026-12-12",
      weekday: "토",
      no: 1,
      published: "오전 8시 발행",
      headline: "반도체가 지수를 끌어올리고, 전셋값은 96주째 올랐다",
      lede: "미국 반도체주가 일제히 반등하며 필라델피아 반도체지수를 4.24% 끌어올렸습니다. 다만 AI 인프라 자금조달 우려에 비트코인은 4만 6,639달러로 밀렸습니다. 서울 전셋값은 96주 연속 상승, 다음 주 청약 물량은 91.8%가 수도권입니다.",
      kpis: [
        {
          label: "미국 증시",
          rows: [
            { k: "나스닥", v: "+1.09%", dir: "up" },
            { k: "필라델피아 반도체", v: "+4.24%", dir: "up" }
          ],
          foot: "다우 -0.31% · S&P500 +0.28%"
        },
        {
          label: "유가 · 비트코인",
          rows: [
            { k: "WTI", v: "-5.80%", s: "$77.20", dir: "down" },
            { k: "비트코인", v: "-3.75%", s: "$46,639", dir: "down" }
          ],
          foot: "브렌트 -6.00%"
        },
        {
          label: "서울 집값",
          rows: [
            { k: "매매", v: "-0.05%", dir: "down" },
            { k: "전세", v: "+0.10%", dir: "up" }
          ],
          foot: "전세 96주 연속 상승"
        },
        {
          label: "다음 주 청약",
          value: "1,821",
          unit: "가구",
          foot: "수도권 91.8% (1,671가구)"
        },
        {
          label: "국내 AI 비서",
          rows: [
            { k: "피클 MAU", v: "100만+" },
            { k: "메타 뮤즈 첫날", v: "27만" }
          ],
          foot: "설치 40만 · 제휴 9곳"
        }
      ],
      sections: [
        {
          id: "markets",
          no: "01",
          tab: "주식·반도체·AI·크립토",
          title: "주식 · 반도체 · AI · 크립토",
          deck: "반도체가 지수를 끌어올린 하루였지만, AI 인프라 자금조달 불안이 가상자산과 관련주를 눌렀습니다.",
          charts: [
            {
              type: "diverging",
              title: "전일 대비 등락률",
              note: "확인된 종목·지수·원자재 16개",
              items: [
                { label: "브로드컴", v: 8.72 },
                { label: "마이크론", v: 6.62 },
                { label: "필라델피아 반도체", v: 4.24 },
                { label: "SK하이닉스 ADR", v: 3.39 },
                { label: "AMD", v: 3.1 },
                { label: "인텔", v: 2.5 },
                { label: "엔비디아", v: 1.56 },
                { label: "나스닥", v: 1.09 },
                { label: "S&P500", v: 0.28 },
                { label: "다우", v: -0.31 },
                { label: "비트코인", v: -3.75 },
                { label: "WTI 유가", v: -5.8 },
                { label: "브렌트유", v: -6.0 },
                { label: "네비우스", v: -6.58 },
                { label: "코어위브", v: -7.24 },
                { label: "아이렌", v: -12.23 }
              ]
            }
          ],
          articles: [
            {
              id: "a1",
              source: "디데일리",
              title: "반도체 반등… 엔비디아 '베라 루빈', 판매 대신 임대 전환",
              summary: "브로드컴 +8.72%, 마이크론 +6.62% 등 반도체가 일제히 반등하며 필라델피아 반도체지수를 4.24% 끌어올렸습니다. 엔비디아는 '베라 루빈'을 임대 방식으로 돌렸습니다. 다음 주 오라클(12/14)과 마이크론(12/17) 실적 발표가 남았습니다.",
              url: "https://www.ddaily.co.kr/page/view/2026121207174908017"
            },
            {
              id: "a2",
              source: "코인텔레그래프 코리아",
              title: "AI 인프라 자금조달 불안 속 비트코인 4만 7,000달러 하회",
              summary: "비트코인이 3.75% 내린 4만 6,639달러로 밀렸고, 미국 현물 ETF에서는 4,105만 달러가 순유출됐습니다. AI 데이터센터 관련주도 함께 약세여서 코어위브 -7.24%, 아이렌 -12.23%를 기록했습니다.",
              url: "https://cointelegraph-kr.com/markets/bitcoin-losses-ai-financing-fears-asian-stocks"
            }
          ]
        },
        {
          id: "sports",
          no: "02",
          tab: "F1·프로야구",
          title: "F1 · 프로야구",
          deck: "스토브리그는 대형 다년계약으로 뜨겁고, F1은 해밀턴의 2027년 준비가 시작됐습니다.",
          charts: [
            {
              type: "bars",
              title: "스토브리그 주요 금액",
              note: "국내는 억원, 외인은 만 달러 — 단위가 달라 한 줄에 나란히 비교할 수 없습니다.",
              groups: [
                {
                  title: "국내 FA 다년계약",
                  unit: "억원",
                  items: [
                    { label: "구자욱", value: 308 },
                    { label: "원태인", value: 195, note: "4년 잔류" },
                    { label: "KIA 나흘 계약", value: 181, note: "홍창기 100 · 전상현 56 · 김태군 25" }
                  ]
                },
                {
                  title: "외인 계약",
                  unit: "만 달러",
                  note: "KIA는 3인 합계, 페덱은 1인 계약입니다.",
                  items: [
                    { label: "KIA 외인 3인", value: 460, note: "네일 180 · 올러 150 · 카스트로 130" },
                    { label: "페덱", value: 250, note: "지바롯데행" }
                  ]
                }
              ]
            }
          ],
          articles: [
            {
              id: "a1",
              source: "F1 Cosmos",
              title: "해밀턴, 페라리 SF-26 바탕으로 2027 오프시즌 목표 설정",
              summary: "고무적인 2026 시즌을 보낸 해밀턴이 페라리 SF-26을 바탕으로 2027 오프시즌 목표를 세웠다는 소식입니다.",
              url: "https://f1cosmos.com/ko/dashboard/news/hamilton-sets-clear-ferrari-off-season-targets-after-encouraging-2026-26121121121"
            },
            {
              id: "a2",
              source: "스포츠조선",
              title: "삼성 원태인 4년 잔류 비화 & 페덱, 지바롯데 이적",
              summary: "원태인의 4년 195억 원 잔류 뒷이야기와 페덱의 250만 달러 지바롯데 이적 과정을 전했습니다.",
              url: "https://www.sportschosun.com/baseball/2026-12-11/202612110100069440005299"
            }
          ]
        },
        {
          id: "industry",
          no: "03",
          tab: "제조업·산업안전",
          title: "제조업 · 산업안전",
          deck: "부울경 조선 6사가 중대재해 예방을 위해 머리를 맞댔고, 경남도는 소규모 사업장 지원 성과를 내놨습니다.",
          charts: [
            {
              type: "beforeAfter",
              title: "경남 소규모 사업장 사고사망자",
              note: "지원 전후 비교",
              before: { label: "지원 전", value: 42, unit: "명" },
              after: { label: "지원 후", value: 35, unit: "명" },
              delta: "-16.7%"
            },
            {
              type: "stats",
              title: "참여 지원 규모",
              items: [
                { k: "50인 미만 전문가 파견", v: "61곳" },
                { k: "20인 미만 컨설팅", v: "60곳" },
                { k: "취약계층 체험교육", v: "472명" }
              ]
            }
          ],
          articles: [
            {
              id: "a1",
              source: "연합뉴스",
              title: "부울경 6대 조선사 CSO, 중대재해 예방 간담회",
              summary: "부산·울산·경남 6대 조선사의 최고안전책임자(CSO)들이 한자리에 모여 중대재해 예방 방안을 논의했습니다.",
              url: "https://www.yna.co.kr/view/AKR20261211157000051"
            },
            {
              id: "a2",
              source: "뉴스핌",
              title: "경남도, 소규모 사업장 중대재해 예방 성과",
              summary: "50인 미만 사업장 61곳에 전문가를 파견하고 20인 미만 60곳을 컨설팅한 결과, 사고사망자가 42명에서 35명으로 16.7% 줄었습니다. 취약계층 체험교육에는 472명이 참여했습니다.",
              url: "https://www.newspim.com/news/view/20261211000988"
            }
          ]
        },
        {
          id: "it",
          no: "04",
          tab: "IT·개발·앱",
          title: "IT · 개발 · 앱",
          deck: "국내 개인용 AI 비서 시장이 한 주 만에 판이 바뀌었습니다. 피클·뮤즈·클로드 듀엣이 나란히 움직였습니다.",
          charts: [
            {
              type: "timeline",
              title: "국내 AI 비서 춘추전국시대",
              note: "12/10 ~ 12/15",
              items: [
                { date: "12/10", title: "피클, PC 앱 출시", note: "MAU 100만+ · 국내 개인용 AI 비서 선두" },
                { date: "12/10", title: "메타 뮤즈 출시", note: "첫날 DAU 27만 · 설치 40만 · 제휴 9곳" },
                { date: "12/11", title: "앤트로픽 클로드 듀엣", note: "153개국에 출시" },
                { date: "", title: "오픈AI 닷츠", note: "플러스 요금제로 확대" },
                { date: "12/15", title: "정부 '모두의 AI' 3종", note: "출시 예정" }
              ]
            },
            {
              type: "stats",
              title: "첫 주 지표",
              items: [
                { k: "피클 MAU", v: "100만+" },
                { k: "뮤즈 첫날 DAU", v: "27만" },
                { k: "뮤즈 설치", v: "40만" },
                { k: "클로드 듀엣 출시국", v: "153개국" }
              ]
            }
          ],
          articles: [
            {
              id: "a1",
              source: "뉴시스",
              title: "국내 개인용 AI 에이전트 경쟁 본격화",
              summary: "피클이 월간활성이용자 100만 명을 넘고 12/10 PC 앱을 내놓은 가운데, 메타 뮤즈가 출시 첫날 DAU 27만·설치 40만을 기록했습니다. 앤트로픽은 클로드 듀엣을 153개국에 열었고, 정부 '모두의 AI' 3종도 12/15 출시를 앞뒀습니다.",
              url: "https://www.newsis.com/view/NISX20261211_0003905565"
            },
            {
              id: "a2",
              source: "펄스테크",
              title: "OpenAI, ChatGPT 모바일 앱에 Codex 원격 접속 도입",
              summary: "오픈AI가 ChatGPT 모바일 앱에서 Codex에 원격으로 접속하는 기능을 넣었습니다.",
              url: "https://pulsetech.news/article.php?id=9285"
            }
          ]
        },
        {
          id: "realty",
          no: "05",
          tab: "부동산·청약·경제",
          title: "부동산 · 청약 · 경제",
          deck: "매매는 약세, 전세는 96주째 오름세. 다음 주 청약은 1,821가구 가운데 91.8%가 수도권입니다.",
          charts: [
            {
              type: "panels",
              title: "주간 변동률 — 매매 vs 전세",
              note: "서울·수도권, 전주 대비",
              panels: [
                {
                  title: "매매",
                  items: [
                    { label: "서울", v: -0.05 },
                    { label: "강남", v: -0.38 },
                    { label: "서초", v: -0.23 },
                    { label: "송파", v: -0.58 },
                    { label: "인천", v: -0.02 },
                    { label: "경기", v: 0.1 },
                    { label: "과천", v: -0.02 },
                    { label: "분당", v: -0.02 }
                  ]
                },
                {
                  title: "전세",
                  items: [
                    { label: "서울", v: 0.1, note: "96주 연속 상승" },
                    { label: "경기", v: 0.15 },
                    { label: "과천", v: 0.4 },
                    { label: "분당", v: 0.16 }
                  ]
                }
              ],
              foot: "서울 전세 +0.10% — 96주 연속 상승"
            },
            {
              type: "stacked",
              title: "다음 주 청약 1,821가구 (12/14~18)",
              segments: [
                { label: "수도권", value: 1671, pct: "91.8%" },
                { label: "비수도권", value: 150, pct: "8.2%" }
              ],
              items: [
                { label: "의정부법조타운 S1·S3", value: 898 },
                { label: "용인반도체클러스터 라온프라이빗", value: 564 },
                { label: "서초 롯데캐슬", value: 146 },
                { label: "교대역 도무스서초", value: 42 },
                { label: "의왕역 한신더휴", value: 16 },
                { label: "용인 양지", value: 5 }
              ]
            }
          ],
          articles: [
            {
              id: "a1",
              source: "파이낸셜뉴스",
              title: "매매가 하락 속 전셋값 96주 연속 상승",
              summary: "서울 아파트 매매가가 0.05% 내린 가운데 전셋값은 0.10% 올라 96주 연속 상승을 이어갔습니다. 매매는 송파 -0.58%, 강남 -0.38%, 서초 -0.23%로 약세가 두드러졌습니다.",
              url: "https://www.fnnews.com/news/202612111521305807"
            },
            {
              id: "a2",
              source: "연합뉴스",
              title: "다음 주 청약 물량 91.8% 수도권 집중",
              summary: "12월 14~18일 전국 청약 물량 1,821가구 가운데 1,671가구(91.8%)가 수도권에 몰렸습니다. 의정부법조타운 S1·S3 898가구, 용인반도체클러스터 라온프라이빗 564가구가 가장 큽니다.",
              url: "https://www.yna.co.kr/view/AKR20261211158000003"
            }
          ]
        }
      ]
    }
  ]
};
