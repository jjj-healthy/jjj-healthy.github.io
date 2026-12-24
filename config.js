// Apps Script 웹 앱을 배포한 뒤 받은 주소(…/exec)를 apiUrl에 넣어주세요.
// 이 주소는 비밀이 아니에요. 모든 요청은 친구별 링크에 담긴 키로 확인합니다.
window.HEALTHY_CONFIG = {
  // 휴대폰 알림(OneSignal) 앱 ID. 비어 있으면 휴대폰 알림 기능이 꺼져 있어요. 공개돼도 괜찮은 값이에요.
  oneSignalAppId: "",
  // 벌금 화면 표시. false면 벌금 관련 화면을 모두 숨겨요 (설정과 기록은 그대로 남아요). 다시 보이려면 true.
  showFines: false,
  // 기록권 화면 표시. false면 기록권 쓰기·남은 장수·나눠 주기를 숨겨요 (이미 쓴 기록은 그대로). 다시 보이려면 true.
  showPasses: false,
  // 맨 위 기본 규칙(주 n일 이상) 표시. 다시 보이려면 true.
  showRules: false,
  apiUrl: "https://script.google.com/macros/s/AKfycbwRFq5iAugbqdUBJJW8geLGBagHXALdw8zmdjSL1ClD6Rg_ImJA_tNaXL3-YUHtB10XVg/exec",
};
