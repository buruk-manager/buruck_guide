# 버럭쌤TV 통합 이용 안내센터

## GitHub Pages 배포
ZIP을 풀고 index.html, style.css, data.js, script.js를 모두 기존 저장소의 동일한 최상위 폴더에 올리세요. 기존 index.html은 새 파일로 교체합니다. GitHub Pages가 이미 활성화되어 있다면 기존 주소에서 변경 사항을 확인할 수 있습니다.

## 수정할 파일
- index.html: 고정 화면 구조, 가입 절차, 메뉴, 제목, 선택 항목
- style.css: 색상, 글꼴, 배치, 반응형 디자인
- data.js: VIP 수강료(단위 만원, VAT 별도), 멤버십 안내, 가입 조건, 방송 일정, 상담 연락처, FAQ, 교육반 추천 문구
- script.js: 데이터 표시, VAT 포함 금액 계산, FAQ 검색 및 분류, 교육반 추천 동작

## 운영 정보 수정 예시
- VIP 수강료는 data.js의 vip 배열에서 prices의 amount를 수정합니다. VAT 포함 금액은 자동 계산됩니다.
- 유튜브 멤버십 가격이 확정되면 youtube 배열의 각 항목에 `"monthlyFee": "월 이용료: 00,000원"` 속성을 추가할 수 있습니다.
- 상담 전화번호와 시간은 contact에서 수정하면 상담 페이지와 FAQ에 함께 반영됩니다.
- 방송 일정은 schedule에서 수정합니다. time(24시간 표시)과 description(한글 표시)을 함께 수정하세요.
- FAQ는 faq 배열에 category, question, answerHtml을 가진 항목을 추가하면 됩니다. category는 course, join, payment, contact 중 하나입니다.
- 가입 조건·교육 내용 변경 시 data.js의 해당 정보 외에 관련 FAQ, finder 안내 문구 및 index.html의 고정 가입 절차도 일치하도록 확인하세요.
- 교육 상세 링크는 educationUrl에서 변경할 수 있습니다.

## 참고
네 파일은 동일 폴더에 있어야 합니다. 서버나 데이터베이스, 별도 라이브러리는 필요하지 않습니다. 브라우저 JavaScript가 활성화되어야 운영 정보가 표시됩니다.

## 디자인 개편 버전
- images/logo.webp를 포함한 images 폴더도 반드시 업로드하세요. 로고는 HTML의 hero-art 영역에 배치되어 본문 폭에 맞춰 정렬됩니다.
- style.css의 :root에서 색상 및 콘텐츠 최대 폭을 수정할 수 있습니다. --wine은 기존 변수명을 유지한 레드 포인트 컬러입니다.
- 교육반 정보와 FAQ는 이전 data.js를 그대로 사용합니다. 기존에 직접 수정한 운영 정보가 있다면 기존 data.js와 비교 후 반영하세요.
