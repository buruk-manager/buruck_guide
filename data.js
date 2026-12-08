/* 버럭쌤TV 운영 정보 수정 파일
 * 금액 단위: 만원 (VAT 별도). VAT 포함 금액은 자동 계산됩니다.
 * vip: VIP 수강료 / youtube: 유튜브 멤버십 / schedule: 방송 일정
 * faq: 자주 묻는 질문 / contact: 상담 연락처 및 시간 / finder: 교육반 찾기
 * FAQ answerHtml은 <p>, <b>, <a> 같은 HTML을 사용할 수 있습니다.
 * {{phone}}, {{tel}}, {{hours}}는 상담 정보로 자동 치환됩니다.
 * 따옴표와 쉼표 등 JavaScript 문법을 유지해 주세요.
 */
window.SITE_DATA = {
  "vatRate": 10,
  "contact": {
    "phone": "010-5779-4232",
    "hours": "평일 오전 9시 ~ 오후 6시"
  },
  "educationUrl": "https://cafe.naver.com/f-e/cafes/29026223/articles/28728?boardtype=L&menuid=142&referrerAllArticles=false",
  "youtubeMonthlyFee": "월 이용료: 유튜브 가입 화면에서 확인",
  "vip": [
    {
      "name": "직장반",
      "label": "실시간 매수·매도 안내",
      "description": "텔레그램을 통해 종목 매수·매도 안내를 실시간으로 받으실 수 있습니다.",
      "joinLink": "#office-join",
      "button": "직장반 가입 방법",
      "id": "office",
      "prices": [
        {
          "period": "6개월",
          "amount": 440
        },
        {
          "period": "12개월",
          "amount": 660
        }
      ],
      "conditionLines": [
        "예수금 5,000만원 이상 가입 가능",
        "버럭쌤과 간단한 통화 후 가입"
      ]
    },
    {
      "name": "전업반",
      "label": "주식 기법 · 실전 트레이딩 교육",
      "description": "직장반 혜택을 포함하며, 주식 기법 강의와 실시간 트레이딩 교육을 제공합니다.",
      "joinLink": "#pro-join",
      "button": "전업반 가입 방법",
      "id": "pro",
      "prices": [
        {
          "period": "6개월",
          "amount": 880
        },
        {
          "period": "12개월",
          "amount": 1300
        }
      ],
      "conditionLines": [
        "예수금 조건 없음",
        "버럭쌤과 통화 면접 후 가입"
      ]
    },
    {
      "name": "매집반",
      "label": "전업반 이후의 교육 과정",
      "description": "전업반에서 배운 내용이 한 번에 이어지는 강의를 제공합니다.",
      "joinLink": "#accum-join",
      "button": "매집반 가입 방법",
      "id": "accum",
      "prices": [
        {
          "period": "12개월",
          "amount": 3000
        },
        {
          "period": "매년 연장 비용",
          "amount": 150
        }
      ],
      "conditionLines": [
        "전업반 1년 이상 수강 후 가입 가능"
      ]
    }
  ],
  "youtube": [
    {
      "name": "찐팬 - 방송 다시보기",
      "label": "방송 복습",
      "description": "일요일 공개방송을 다시 시청하며 공부할 수 있는 멤버십입니다.",
      "joinLink": "#youtube-join",
      "button": "가입 방법 보기"
    },
    {
      "name": "완전찐팬 - 스윙반",
      "label": "종목 추천",
      "description": "이전 등급 혜택 포함\n종목 추천을 제공하는 멤버십입니다.",
      "joinLink": "#youtube-join",
      "button": "가입 방법 보기"
    },
    {
      "name": "완전찐팬 - 차트반",
      "label": "종목 추천 · 시나리오 · 다시보기",
      "description": "이전 등급 혜택 포함\n종목 추천, 버럭쌤 시나리오, 차트 공부, \n실시간 트레이딩 라이브 다시보기를 제공합니다.",
      "joinLink": "#youtube-join",
      "button": "가입 방법 보기"
    }
  ],
  "schedule": [
    {
      "label": "WEEKLY LIVE",
      "days": [
        "매주",
        "일요일"
      ],
      "title": "정규 방송",
      "time": "21:00 ~ 22:30",
      "description": "저녁 9시 ~ 10시 30분",
      "note": ""
    },
    {
      "label": "LIVE TRADING",
      "days": [
        "평일",
        "월~금"
      ],
      "title": "실시간 트레이딩 방송",
      "time": "08:40 ~ 10:40",
      "description": "오전 8시 40분 ~ 10시 40분",
      "note": "추후 일정 변경 안내 전까지 진행합니다."
    }
  ],
  "faq": [
    {
      "category": "course",
      "question": "주식 초보인데 어느 반에 가입해야 하나요?",
      "answerHtml": "먼저 유튜브 멤버십을 통해 방송 다시보기와 버럭쌤 시나리오를 보며 공부하시는 것을 권장드립니다. 그 이상의 공부를 원하신다면 차트반 또는 전업반에 가입하시는 것을 추천드립니다."
    },
    {
      "category": "course",
      "question": "매수, 매도만 받고 싶은데 어느 반에 가입해야 하나요?",
      "answerHtml": "텔레그램을 통해 종목 매수·매도 안내를 실시간으로 받아보실 수 있는 직장반을 추천드립니다. <a href=\"#office-join\">직장반 가입 조건 확인하기</a>"
    },
    {
      "category": "course",
      "question": "스윙반과 차트반의 차이는 무엇인가요?",
      "answerHtml": "<p><b>스윙반:</b> 종목 추천을 제공합니다.</p><p><b>차트반:</b> 종목 추천, 버럭쌤 시나리오, 실시간 트레이딩 라이브 다시보기를 제공합니다.</p>"
    },
    {
      "category": "course",
      "question": "직장반과 전업반의 차이는 무엇인가요?",
      "answerHtml": "<p><b>직장반:</b> 별도의 주식 공부보다는 매수·매도 안내만 받고 싶으신 분들을 위한 반입니다.</p><p><b>전업반:</b> 직장반 혜택을 포함하며, 주식 기법 강의와 실시간 트레이딩 교육을 진행합니다.</p>"
    },
    {
      "category": "course",
      "question": "수강료는 얼마인가요?",
      "answerHtml": "직장반, 전업반, 매집반의 수강료 및 VAT 포함 금액은 <a href=\"#courses\">수강 종류 및 수강료</a>에서 확인해 주세요. 유튜브 멤버십 이용료는 유튜브 가입 화면에서 확인하실 수 있습니다.",
      "keywords": "가격 비용 결제 수강료 부가세"
    },
    {
      "category": "join",
      "question": "차트반은 어디에서 가입하나요?",
      "answerHtml": "차트반은 유튜브 멤버십이므로 유튜브에서 가입하셔야 합니다. 가입 방법은 네이버 카페의 가입 안내 또는 <a href=\"#youtube-join\">이 사이트의 가입 방법</a>을 참고해 주세요."
    },
    {
      "category": "join",
      "question": "회원가입을 했는데 멤버십 방송이 보이지 않아요.",
      "answerHtml": "유튜브 회원가입 및 일반 구독과 유료 멤버십 가입은 서로 다릅니다. 버럭쌤TV 채널에서 유료 멤버십에 가입하셨는지 확인해 주세요."
    },
    {
      "category": "join",
      "question": "전업반은 전업 투자자만 가입할 수 있나요?",
      "answerHtml": "아닙니다. 직장인도 가입할 수 있습니다. 주식을 정말 배우고 싶으신 분이라면 버럭쌤과 통화 면접을 거쳐 가입하실 수 있습니다."
    },
    {
      "category": "join",
      "question": "매집반은 누구나 가입할 수 있나요?",
      "answerHtml": "매집반은 전업반을 1년 이상 수강하신 분에 한해 가입할 수 있습니다. 전업반의 내용이 한 번에 이어지는 강의를 제공합니다."
    },
    {
      "category": "payment",
      "question": "유튜브 멤버십을 다른 반으로 변경하고 싶어요.",
      "answerHtml": "유튜브 멤버십 관리 화면에서 등급 변경 또는 업그레이드 기능을 이용하여 원하시는 반으로 변경하실 수 있습니다."
    },
    {
      "category": "payment",
      "question": "VIP 교육반을 다른 반으로 변경하고 싶어요.",
      "answerHtml": "매니저에게 문의해 주시면 상담 후 변경을 도와드립니다."
    },
    {
      "category": "payment",
      "question": "유튜브 멤버십 해지는 어떻게 하나요?",
      "answerHtml": "유튜브에서 가입하신 멤버십을 직접 해지하셔야 합니다. 유튜브의 구매 항목 및 멤버십 관리 화면을 확인해 주세요."
    },
    {
      "category": "contact",
      "question": "전화 상담도 가능한가요?",
      "answerHtml": "네, 가능합니다. 다만 원활한 상담을 위해 현재 이용 안내 사이트의 내용을 먼저 확인해 주세요. 이미 안내된 내용에 대한 문의는 답변이 지연되거나 누락될 수 있습니다.<p>가입 의사가 있으신 분은 <a href=\"tel:{{tel}}\">{{phone}}</a>로 문의해 주세요.</p><p>상담 가능 시간: {{hours}}</p>"
    },
    {
      "category": "contact",
      "question": "상담 가능 시간은 언제인가요?",
      "answerHtml": "{{hours}}까지 상담이 가능합니다."
    }
  ],
  "finder": {
    "beginner": {
      "title": "유튜브 멤버십",
      "description": "먼저 방송 다시보기와 시나리오 등을 통해 공부하신 후, 더 깊이 배우고 싶으시면 차트반 또는 전업반을 고려해 주세요.",
      "joinLink": "#youtube-join"
    },
    "swing": {
      "title": "스윙반",
      "description": "종목 추천을 제공하는 유튜브 멤버십입니다.",
      "joinLink": "#youtube-join"
    },
    "chart": {
      "title": "차트반",
      "description": "종목 추천, 시나리오, 실시간 트레이딩 라이브 다시보기를 제공합니다.",
      "joinLink": "#youtube-join"
    },
    "office": {
      "title": "직장반",
      "description": "실시간 매수·매도 안내를 제공합니다. 예수금 5,000만원 이상 및 통화 상담이 필요합니다.",
      "joinLink": "#office-join"
    },
    "pro": {
      "title": "전업반",
      "description": "직장반 혜택과 주식 기법 강의, 실시간 트레이딩 교육을 제공합니다. 통화 면접이 필요합니다.",
      "joinLink": "#pro-join"
    },
    "accum": {
      "title": "매집반",
      "description": "전업반 1년 이상 수강한 분이 가입할 수 있습니다.",
      "joinLink": "#accum-join"
    }
  }
};
