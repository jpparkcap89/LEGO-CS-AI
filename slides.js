"use strict";
/* 수업 자료(차시별 슬라이드). 키: "학년-차시", 각 장: [꼬리표, 제목, 본문 HTML].
   index.html의 render()가 SLIDES[key]를 읽어 보여 줍니다. 체험 도구는 SIM에 있습니다. */

/* ---------- 본문 조각 ---------- */
const sText = t => `<p class="sText">${t}</p>`;
const sTip = t => `<p class="sTip">${t}</p>`;
const sCards = a => `<div class="sCards">${a.map(([i, t, d]) => `<div><i>${i}</i><b>${t}</b><p>${d}</p></div>`).join("")}</div>`;
const sSeq = a => `<ol class="sSeq">${a.map(t => `<li>${t}</li>`).join("")}</ol>`;
/* 줄: [들여쓰기, 글, 강조(선택)] */
const sCode = (a, cap) => `<figure class="sCode"><figcaption><span>${cap || "슈도코드"}</span><button onclick="openPseudo()">❔ 슈도코드란?</button></figcaption>${a.map(([n, t, on]) => `<div style="margin-left:${n * 30}px"${on ? ' class="on"' : ""}>${t}</div>`).join("")}</figure>`;
const sTwo = (a, b) => `<div class="sTwo"><div>${a}</div><div>${b}</div></div>`;
const sTable = (h, r) => `<table class="sTable"><tr>${h.map(x => `<th>${x}</th>`).join("")}</tr>${r.map(x => `<tr>${x.map(y => `<td>${y || "&nbsp;"}</td>`).join("")}</tr>`).join("")}</table>`;
const sFix = a => `<div class="sFix">${a.map(([p, f]) => `<div><b>😵 ${p}</b><p>🔧 ${f}</p></div>`).join("")}</div>`;
const sLevels = a => `<div class="sCards sLevels">${a.map(([t, d], i) => `<div><i>${"⭐".repeat(i + 1)}</i><b>${t}</b><p>${d}</p></div>`).join("")}</div>`;
const sAsk = key => `<div class="sAskSlot" data-ask="${key}"></div>`;
const askHtml = L => `<p class="sBig">“${L.guide}”</p>` + sCards(L.ask.map((t, i) => ["💡", `탐구 질문 예시 ${i + 1}`, t])) +
  `<button class="sub" onclick="openQuestionHelp()">질문 만드는 방법</button>`;
const sAnswer = t => `<details class="sHide"><summary>정답 보기</summary><p>${t}</p></details>`;
const sTimer = min => `<div class="sSim sMini" data-sim="timer" data-min="${min}"></div>`;
const sGuide = () => `<div class="slideGuide" data-guide></div>`;
const sTeam = (build, code) => `<div class="sTwo">${sCards([["🧱", "조립팀 (2명)", build]])}${sCards([["💻", "코딩팀 (2명)", code]])}</div>` + sTimer(5);
/* 슈도코드 안내: 5·6학년 1차시 첫머리, 배워요 1차시, 코드 칸의 ‘슈도코드란?’ 창에서 함께 씀 */
function sPseudoIntro() {
  return sText("<b>슈도코드</b>는 코딩하기 전에 할 일을 <b>우리말로 차례차례 적은 계획</b>이에요.<br>‘슈도’는 ‘가짜’라는 뜻이에요. 코드처럼 생겼지만 진짜 코드는 아니랍니다.") +
    sCards([["🍜", "이미 알고 있어요", "물 끓이기 → 면 넣기 → 4분 기다리기. 라면 끓이는 순서도 슈도코드예요"], ["✏️", "정답 형식이 없어요", "글, 화살표, 그림 모두 좋아요. 친구가 알아보면 돼요"], ["🤖", "로봇은 못 읽어요", "사람이 읽는 계획이라, 다 쓴 뒤에 코딩 블록으로 옮겨요"]]) +
    sTip("👍 왜 쓸까요? 빨리 쓸 수 있고, 만들기 전에 빠진 순서를 미리 찾을 수 있어요.");
}
function openPseudo() {
  let d = $("pseudoDialog");
  if (!d) { d = document.createElement("dialog"); d.id = "pseudoDialog"; d.className = "pseudoDialog"; d.setAttribute("aria-label", "슈도코드란?"); d.innerHTML = `<h2>📝 슈도코드란?</h2>${sPseudoIntro()}<button class="act" onclick="$('pseudoDialog').close()">닫기</button>`; d.onclick = e => { if (e.target === d) d.close(); }; document.body.appendChild(d); }
  d.showModal();
}
const sSim = name => `<div class="sSim" data-sim="${name}"></div>`;

const SLIDES = {
/* ===================== 5학년 ===================== */
"5-1": [
 ["여는 이야기", "🍽️ 주문 버튼을 누르면 생기는 일", sText("식당 화면에서 음식 버튼을 눌러 주문해 본 적이 있나요?<br>버튼을 <b>누르면</b> 주문이 들어가고, 웨이터가 음식을 가져다줘요.") + sTip("🗣️ 로봇 웨이터라면 무엇을 보고 ‘지금 움직여야지!’ 하고 알아챌까요?")],
 ["슈도코드 ①", "📝 처음 만나요, 슈도코드", sPseudoIntro()],
 ["슈도코드 ②", "우리말 계획이 코드가 되기까지", sTwo(sCode([[0, "파란 막대를 스캔하면"], [1, "앞으로 간다"], [1, "왼쪽으로 돈다"]], "슈도코드 · 사람이 읽는 계획"), sCode([[0, "[파랑]이 감지됐을 때", 1], [1, "[2]만큼 앞으로 움직이기"], [1, "왼쪽으로 [90]도 회전하기"]], "코딩 블록 · 로봇이 읽는 명령")) + sTip("🔍 두 가지를 견주어 봐요. 같은 점은 무엇이고, 코드에만 있는 것은 무엇인가요?")],
 ["슈도코드 연습", "배달 순서를 맞춰 보세요", sSim("order")],
 ["핵심 개념", "이벤트: ‘~일 때 ~한다’", sText("<b>이벤트</b>는 프로그램이 반응하게 만드는 신호예요.") + sCards([["🔔", "초인종이 울릴 때", "문을 열러 가요"], ["📱", "화면을 누를 때", "앱이 열려요"], ["🟦", "파랑이 감지됐을 때", "로봇 웨이터가 움직여요"]]) + sTip("우리 교실에서 찾을 수 있는 이벤트를 하나 말해 봐요.")],
 ["조립과 예측", "로봇 웨이터를 만들어요", sCards([["🤖", "로봇 웨이터", "모터 두 개로 앞으로 가고 돌아요"], ["🔎", "컬러 스캐너", "컬러 센서가 색을 알아봐요"], ["🟦🟨🟩🟥", "색 막대", "스캔하면 로봇에게 신호가 돼요"]]) + sTip("일찍 끝났다면? 색 막대가 어떤 일을 할지 예측하고 옆 모둠을 도와요.") + sTimer(7) + sGuide()],
 ["버그 찾기", "로봇이 왜 가만히 있을까?", sSim("event")],
 ["탐구 질문", "우리 모둠은 무엇이 궁금한가요?", sAsk("5-1")],
 ["다듬기", "둘씩 나누어 식당을 완성해요", sTeam("색 브릭으로 테이블과 음식을 만들어 정해진 자리에 놓아요.", "색 막대마다 이벤트를 하나씩 만들어, 스캔하면 알맞은 테이블로 가게 해요.")],
 ["기록하기", "이벤트 기록표를 채워요", sTable(["스캔한 색", "로봇이 할 일 (예측)", "실제로 한 일", "고친 점"], [["🟦 파랑", "", "", ""], ["🟨 노랑", "", "", ""], ["🟩 초록", "", "", ""], ["🟥 빨강", "", "", ""]])],
 ["정리", "이벤트로 설명해요", sText("“<b>__________</b> 일 때, 로봇 웨이터가 <b>__________</b> 한다.”") + sTip("예: 컬러 센서가 파랑을 감지했을 때, 웨이터가 앞으로 갔다가 왼쪽으로 돈다.") + sTip("다음 시간 예고 ⏰ 누가 멈춰 줄 때까지 계속 울리는 알람은 어떻게 만들까요?")]
],
"5-2": [
 ["여는 이야기", "⏰ 멈춰 줄 때까지 울리는 소리", sText("화재 경보는 누군가 끌 때까지 계속 울려요.<br>딱 한 번만 울리고 끝난다면 어떻게 될까요?") + sTip("🗣️ 나는 아침에 어떻게 일어나나요? 내가 갖고 싶은 알람을 짝에게 소개해 봐요.")],
 ["핵심 개념", "‘~까지 반복하기’ 루프", sTwo(sCode([[0, "버튼을 누를 때까지 반복", 1], [1, "알람 소리 내기"], [1, "시계 움직이기"], [0, "멈추기"]], "슈도코드"), sText("조건이 <b>참</b>이 될 때까지<br>안에 있는 명령을 되풀이해요.<br><br>조건이 참이 되면 루프를 빠져나와요.")) + sTip("알람을 멈출 수 있는 다른 조건도 떠올려 봐요. 예: 화면 밀기, 불 켜기")],
 ["체험하기", "알람을 멈춰 보세요", sSim("alarm")],
 ["조립과 예측", "알람 시계와 제어 버튼을 만들어요", sTwo(sCode([[0, "[레버가 둘 다 아래인가?] 까지 반복", 1], [1, "피아노 소리 내기"]], "시작 코드를 우리말로 읽으면"), sText("이 코드는 무슨 일을 할까요?<br>소리는 <b>언제</b> 멈출까요?")) + sTip("일찍 끝났다면? 시곗바늘을 지금 시각에 맞춰 봐요.") + sTimer(7) + sGuide()],
 ["핵심 개념", "주석: 코드에 붙이는 쪽지", sTwo(sCode([[0, "버튼을 누를 때까지 반복", 1], [1, "소리 내기"], [0, "💬 일어나서 버튼을 눌러야 꺼진다"]], "주석이 달린 코드"), sText("<b>주석</b>은 로봇이 실행하지 않는 설명 글이에요.<br><br>친구나 미래의 내가 코드를 쉽게 이해하도록 도와줘요.")) + sTip("코딩 블록에서 마우스 오른쪽 버튼을 누르면 주석을 달 수 있어요.")],
 ["탐구 질문", "우리 모둠은 무엇이 궁금한가요?", sAsk("5-2")],
 ["버그 찾기", "이 알람은 왜 이상할까?", sTwo(sCode([[0, "버튼을 누를 때까지 반복", 1], [1, "시계 움직이기"], [0, "알람 소리 내기"]], "버그가 숨은 코드"), sText("알람이 <b>소리 없이</b> 움직이기만 해요.<br>버튼을 누르고 나서야 소리가 나요.") + sAnswer("‘알람 소리 내기’가 루프 밖에 있어서예요. 루프 안으로 옮기면 움직일 때마다 소리가 나요."))],
 ["다듬기", "일어나기 싫을 땐? 스누즈 기능!", sText("<b>스누즈</b>는 알람을 잠깐 쉬게 했다가 다시 울리게 하는 기능이에요.") + sTeam("아침이 즐거워지도록 알람 시계를 고치고 꾸며요. 더 잘 도망가게 만들어도 좋아요.", "완전히 끄기 전에 스누즈가 되게 하고, 루프가 하는 일을 주석으로 적어요.")],
 ["기록하기", "멈추는 조건을 바꿔 봐요", sTable(["멈추는 조건", "예측", "알람이 실제로 멈춘 때", "일어나기에 좋은가? (⭐ 1~3)"], [["레버 둘 다 아래로", "", "", ""], ["레버 하나만 아래로", "", "", ""], ["(우리가 만든 조건)", "", "", ""]])],
 ["정리", "루프로 설명해요", sText("“우리 알람은 <b>__________</b> 까지 <b>__________</b> 을(를) 반복한다.<br>주석에는 <b>__________</b> 라고 적었다.”") + sTip("다음 시간 예고 🎮 게임은 점수를 줄 때를 어떻게 알까요?")]
],
"5-3": [
 ["여는 이야기", "🎮 게임에는 규칙이 숨어 있어요", sText("블록에 부딪히면 동전을 얻고, 하트에 닿으면 생명이 늘어요.<br>게임은 이런 규칙으로 움직여요.") + sTip("🗣️ 좋아하는 게임의 규칙을 “만약 ___라면 ___”으로 말해 봐요.")],
 ["몸으로 익히기", "만약 놀이", sCards([["☔", "만약 비가 온다면", "우산 쓰는 흉내를 내요"], ["🍙", "만약 배가 고프다면", "냠냠 먹는 흉내를 내요"], ["🔴", "만약 선생님이 빨간색을 들면", "모두 얼음!"]]) + sTip("선생님이 파란색을 들면? 조건에 맞지 않으니 아무 일도 일어나지 않아요.")],
 ["핵심 개념", "조건문: 만약 ~(이)라면", sTwo(sCode([[0, "계속 반복"], [1, "만약 [빨강이 감지]되면", 1], [2, "승리 소리 내기"]], "슈도코드"), sText("조건이 <b>참</b>이면 안에 있는 명령을 실행해요.<br><br>조건이 <b>거짓</b>이면 그냥 지나가요.")) + sTip("❓ ‘계속 반복’이 없다면 센서는 색을 몇 번이나 확인할까요?")],
 ["체험하기", "누가 지나가면 소리가 날까?", sSim("cond")],
 ["조립과 예측", "살아 움직이는 비디오 게임", sCards([["🎡", "조종 바퀴", "플레이어가 손으로 돌려요"], ["🛒", "캐릭터 카트", "바퀴를 돌리면 미니피겨가 레일을 따라 움직여요"], ["🔎", "컬러 센서", "지나가는 미니피겨의 색을 알아봐요"]]) + sTip("이 게임에서 캐릭터는 어떻게 성공할 수 있을까요? 예측을 탐구노트에 적어요.") + sTimer(7) + sGuide()],
 ["해결 도우미", "소리가 나지 않을 때", sFix([["빨강 미니피겨인데 조용해요", "조건문 안의 색과 미니피겨의 색이 같은지 봐요."], ["바퀴를 돌려도 안 움직여요", "왼쪽·오른쪽 모터를 바르게 골랐는지 봐요."], ["반대쪽으로 가요", "모터가 도는 방향을 바꿔 봐요."]])],
 ["탐구 질문", "우리 모둠은 무엇이 궁금한가요?", sAsk("5-3")],
 ["게임 설계", "이기는 규칙, 지는 규칙", sTable(["만약 (조건)", "라면 (일어나는 일)"], [["승리 소리를 5번 울리면", "이긴다"], ["제한 시간 안에 끝까지 못 가면", "진다"], ["(우리 모둠 규칙)", ""]]) + sTip("숲, 바다, 우주처럼 게임의 배경도 함께 정해요.")],
 ["다듬기", "우리만의 게임으로 바꿔요", sTeam("정한 배경에 어울리는 장식과 장애물을 만들어요.", "조건문으로 새로운 게임 규칙을 하나 더 넣어요.") + sTip("🚀 도전: “아니면”을 넣어 조건이 거짓일 때 할 일도 정해 봐요.")],
 ["기록하기", "옆 모둠을 초대해 시험해요", sTable(["플레이어", "소리가 난 횟수", "걸린 시간 (초)", "규칙이 이해됐나요?"], [["1", "", "", "⭕ / ❌"], ["2", "", "", "⭕ / ❌"], ["3", "", "", "⭕ / ❌"]])],
 ["정리", "조건문으로 설명해요", sText("“우리 게임에서는 만약 <b>__________</b> 라면 <b>__________</b> 한다.”") + sTip("다음 시간 예고 💃 색이 아니라 ‘내 몸동작’을 알아보게 할 수도 있을까요?")]
],
"5-4": [
 ["여는 이야기", "💃 내 춤을 따라 하는 로봇", sText("카메라 앞에서 내가 팔을 올리면 로봇도 팔을 올려요.<br>로봇은 어떻게 내 동작을 알아봤을까요?") + sTip("🗣️ AI를 써 본 적이 있나요? 음성 비서, 추천 영상처럼 생활 속 AI를 찾아봐요.")],
 ["핵심 개념", "미리 훈련된 분류기", sSeq(["👥 여러 사람의 포즈로 미리 훈련", "📷 카메라로 내 포즈 보기", "🔍 배운 자료와 비교", "🏷️ ‘팔 올리기’라고 예측"]) + sTip("<b>분류기</b>는 자료를 보고 어떤 종류인지 나누는 AI 도구예요. 배운 자료에 따라 정확도가 달라져요.")],
 ["AI의 눈", "AI는 나를 막대 사람처럼 봐요", sTwo(`<div class="sFigs">${poseFig(165, 165, "팔 올리기")}${poseFig(90, 90, "양팔 벌리기")}</div>`, sText("어깨, 팔꿈치, 손목, 무릎 같은 <b>몸의 주요 지점</b>을 찾아 점처럼 이어요.<br><br>점 사이의 거리와 각도로 포즈를 알아맞혀요.")) + sTip("🔒 Coding Canvas는 사진을 저장하지 않고, 몸의 지점 자료만 기기 안에서 써요.")],
 ["체험하기", "어떤 두 포즈가 헷갈릴까?", sSim("pose")],
 ["조립과 예측", "로봇 댄서를 만들어요", sTwo(sCode([[0, "[팔 올리기]가 감지됐을 때", 1], [1, "왼쪽 모터 돌리기"], [1, "오른쪽 모터 돌리기"]], "시작 코드를 우리말로 읽으면"), sText("내가 팔을 올리면<br>로봇은 어떻게 움직일까요?")) + sTip("시작하기 전에 로봇의 두 팔을 아래로 내려 둬요. 매번 같은 자세에서 시작해야 해요.") + sTimer(7) + sGuide()],
 ["약속", "카메라 앞에서", sCards([["🙋", "허락 먼저", "친구가 원하지 않으면 카메라에 담지 않아요"], ["↔️", "간격 두기", "팔을 뻗어도 닿지 않게 서요"], ["🤝", "모두 함께", "하기 어려운 포즈는 다른 포즈로 바꾸거나 친구가 대신해요"]])],
 ["해보기", "AI는 얼마나 확신할까?", sTable(["바꿔 볼 것", "예측", "AI가 알아봤나요?", "확신한 정도"], [["팔을 반만 올리기", "", "⭕ / ❌", ""], ["옆으로 돌아서서 하기", "", "⭕ / ❌", ""], ["다른 친구가 하기", "", "⭕ / ❌", ""]]) + sTip("AI는 어느 정도 확신할 때만 ‘감지했다’고 알려 줘요.")],
 ["탐구 질문", "우리 모둠은 무엇이 궁금한가요?", sAsk("5-4")],
 ["다듬기", "로봇 댄서의 무대를 열어요", sTeam("나무, 집, 조명처럼 춤에 어울리는 무대와 배경을 만들어요.", "준비된 다른 포즈에도 이벤트를 만들어 새 동작을 따라 하게 해요.") + sTip("노래나 주제를 정하면 더 멋진 공연이 돼요.")],
 ["함께 생각하기", "얼굴을 알아보는 AI, 좋기만 할까?", sTwo(sCards([["👍", "좋은 점", "문을 편하게 열어요<br>자율주행차가 사람을 알아보고 멈춰요"]]), sCards([["🤔", "걱정되는 점", "허락 없이 나를 알아볼 수 있어요<br>배운 자료가 부족하면 어떤 사람은 잘못 알아봐요"]])) + sTip("온라인에 사진을 올리기 전에 무엇을 확인해야 할까요?")],
 ["정리", "AI를 설명해요", sText("“미리 훈련된 분류기는 <b>__________</b> 자료를 보고<br>내 포즈가 <b>__________</b> 인지 예측한다.”") + sTip("다음 시간 예고 🎤 지금까지 만든 것 중 가장 자랑하고 싶은 작품은 무엇인가요?")]
],
"5-5": [
 ["여는 이야기", "🎤 우리 모둠 쇼케이스에 어서 오세요", sText("오늘은 우리가 전문가! 완벽한 로봇보다<br><b>어떤 질문을 품고, 어떻게 해결했는지</b>를 들려주세요.") + sTip("실패했던 이야기도 아주 좋은 발표 내용이에요.")],
 ["돌아보기", "네 번의 탐구, 무엇이 남았나요?", sCards([["🍽️", "1차시 · 이벤트", "“___일 때 ___한다”"], ["⏰", "2차시 · 루프", "“___까지 ___을(를) 반복한다”"], ["🎮", "3차시 · 조건문", "“만약 ___라면 ___한다”"], ["💃", "4차시 · AI", "“자료를 보고 ___라고 예측한다”"]]) + sTip("발표할 작품을 고르고, 위 문장 중 하나로 설명해 봐요.")],
 ["발표 설계", "2분 발표, 이렇게 짜요", sSeq(["❓ 질문<br>무엇이 궁금했나?<br>(20초)", "🔮 예측<br>어떻게 될 줄 알았나?<br>(20초)", "🤖 시연<br>직접 보여 주기<br>(40초)", "📊 결과와 근거<br>기록으로 말하기<br>(40초)"])],
 ["근거 고르기", "“그냥요” 대신 기록으로!", sTwo(sCards([["🤔", "아쉬운 말", "“조건을 바꾸니까 잘 됐어요.”"]]), sCards([["💪", "힘 있는 말", "“조건의 색을 고치기 전에는 3번 중 0번, 고친 뒤에는 3번 중 3번 소리가 났어요.”"]])) + sTip("탐구노트를 펴고 숫자나 그림이 있는 기록에 별표를 해요.")],
 ["말하기 연습", "문장 틀을 골라 연습해요", sCards([["1️⃣", "질문장", "“우리는 ____가 궁금했습니다.”"], ["2️⃣", "빌더", "“이 부분은 ____하려고 이렇게 만들었습니다.”"], ["3️⃣", "코더", "“여기에서 ____을(를) 사용했습니다.”"], ["4️⃣", "기록관", "“____번 시험해 보니 ____였습니다.”"]])],
 ["발표 시간", "발표 타이머", sSim("timer")],
 ["듣는 약속", "좋았던 점과 ‘만약에’", sCards([["💛", "마음에 든 점", "“____한 점이 마음에 들었어요.”"], ["🌱", "만약에", "“만약 ____을(를) 해 본다면 어떨까요?”"], ["🙌", "빌려 온 생각", "“____ 모둠에게서 ____ 아이디어를 얻었어요.”"]]) + sTip("사람이 아니라 작품과 생각에 대해 말해요.")],
 ["질문 주고받기", "발표자에게 이렇게 물어봐요", sCards([["🔍", "까닭 묻기", "“왜 그 방법을 골랐나요?”"], ["🔄", "바꿔 보기", "“만약 ____을(를) 바꾸면 어떻게 될까요?”"], ["🧗", "과정 묻기", "“가장 어려웠던 점은 어떻게 해결했나요?”"]])],
 ["정리", "5차시 동안 자란 나", sText("“처음에 나는 <b>__________</b> 라고 생각했는데,<br>지금은 <b>__________</b> 라고 생각한다.”") + sTip("받은 쪽지 가운데 가장 힘이 된 한 장을 탐구노트에 붙여요.")]
],
/* ===================== 6학년 ===================== */
"6-1": [
 ["여는 이야기", "🎢 두근두근, 드롭 타워!", sText("탑승차가 높은 기둥을 <b>조금씩, 조금씩</b> 올라가다가…<br>생각지도 못한 순간 뚝! 떨어져요.") + sTip("🗣️ 드롭 타워나 해적선에서 되풀이되는 움직임을 찾아 말해 봐요.")],
 ["슈도코드", "📝 코딩 전에 쓰는 우리말 계획", sPseudoIntro()],
 ["핵심 개념 ①", "루프로 짧게 쓰기", sTwo(sCode([[0, "조금 올라가기"], [0, "1초 멈추기"], [0, "조금 올라가기"], [0, "1초 멈추기"], [0, "조금 올라가기"], [0, "1초 멈추기"]], "루프가 없을 때 · 6줄"), sCode([[0, "3번 반복하기", 1], [1, "조금 올라가기"], [1, "1초 멈추기"]], "루프를 쓸 때 · 3줄")) + sTip("❓ 멈추는 시간을 모두 2초로 바꾸려면 각각 몇 군데를 고쳐야 할까요?")],
 ["조립과 예측", "드롭 타워를 만들어요", sCards([["🗼", "기둥", "탑승차가 오르내리는 길이에요"], ["⚙️", "모터", "탑승차를 끌어 올리고 내려요"], ["🧍", "탑승차", "미니피겨가 타요. 안전하게 앉혀 줘요"]]) + sTip("앞에서 본 ‘3번 반복하기’ 코드를 실행하면 탑승차는 어떻게 움직일까요?") + sTimer(7) + sGuide()],
 ["핵심 개념 ②", "조금 바꾸고, 시험하고, 또 바꾸고", sSeq(["🔧 한 가지만 바꾸기", "▶️ 시험하기", "👀 살펴보기", "✏️ 기록하기"]) + sTip("만들기를 되풀이하며 조금씩 더 좋게 고치는 것도 ‘반복’이라고 해요. 네 번째가 끝나면 다시 첫 번째로!")],
 ["핵심 개념 ③", "중첩 루프 = 반복 안의 반복", sTwo(sCode([[0, "2번 반복 &nbsp;(바깥: 운행 횟수)", 1], [1, "3번 반복 &nbsp;(안쪽: 올라가기)", 1], [2, "조금 올라가고 멈추기"], [1, "급강하하기"]], "슈도코드"), sText("<b>안쪽 루프</b>가 다 끝나야 급강하해요.<br><br>바깥 루프가 한 번 돌 때마다 안쪽 루프는 <b>처음부터 다시</b> 시작해요."))],
 ["체험하기", "반복 횟수를 바꿔 보세요", sSim("nest")],
 ["버그 찾기", "급강하가 너무 많아요!", sTwo(sCode([[0, "2번 반복"], [1, "3번 반복", 1], [2, "조금 올라가고 멈추기"], [2, "급강하하기"]], "버그가 숨은 코드"), sText("꼭대기까지 간 다음 떨어져야 하는데,<br><b>조금 오를 때마다</b> 떨어져요.") + sAnswer("‘급강하하기’가 안쪽 루프에 들어 있어서 6번이나 떨어져요. 안쪽 루프 밖, 바깥 루프 안으로 옮기면 2번이 돼요."))],
 ["탐구 질문", "우리 모둠은 무엇이 궁금한가요?", sAsk("6-1")],
 ["다듬기", "더 신나는 놀이기구로!", sTeam("용, 우주, 해적처럼 주제를 정해 꾸미고 타고 내리는 곳을 만들어요.", "루프로 탑승차를 오르내리게 하고, 떨어지기 전에 알림 소리를 넣어요.") + sTip("🚀 도전: 중첩 루프로 손님을 여러 번 태워 봐요. 느린 속도부터 시험해요.")],
 ["기록하기", "무엇을 바꾸었더니 달라졌나요?", sTable(["시험", "바꾼 것 한 가지", "예측", "결과"], [["1번째", "(예) 올라가는 횟수 3 → 5", "", ""], ["2번째", "", "", ""], ["3번째", "", "", ""]])],
 ["정리", "설계자의 한마디", sText("“루프를 써서 <b>__________</b> 을(를) <b>____</b>번 되풀이했다.<br>시험해 보고 <b>__________</b> 을(를) 바꾸었더니 더 좋아졌다.”") + sTip("다음 시간 예고 ⚽ 골키퍼는 어느 쪽을 막을지 어떻게 정할까요?")]
],
"6-2": [
 ["여는 이야기", "⚽ 골키퍼의 고민", sText("상대가 어디로 찰지 알 수 없어요.<br>골키퍼는 <b>한 번에 한 곳</b>만 지킬 수 있죠. 왼쪽? 가운데? 오른쪽?") + sTip("🗣️ 내가 골키퍼라면 어디로 움직일까요? 까닭도 말해 봐요.")],
 ["핵심 개념", "변수는 값을 담는 상자", sTwo(sCards([["🏷️", "이름", "‘위치’처럼 무엇을 담았는지 알 수 있게 지어요"], ["🔢", "값", "숫자나 낱말을 담아요. 새 값을 넣으면 바뀌어요"]]), sCode([[0, "[위치]를 [1]로 정하기", 1], [0, "[위치]만큼 골키퍼 움직이기"]], "슈도코드")) + sTip("로봇 팔을 만드는 엔지니어도 위치, 각도, 속도를 변수에 담아요.")],
 ["체험하기", "변수를 바꾸고 슛을 막아 보세요", sSim("goal")],
 ["조립과 예측", "골키퍼와 키커를 만들어요", sTwo(sCode([[0, "[보라색]이 감지됐을 때", 1], [1, "[위치]를 [1]로 정하기", 1], [1, "[위치]만큼 골키퍼 움직이기"]], "시작 코드를 우리말로 읽으면"), sText("골키퍼, 키커, 공, 컬러 보드를 만들어요.<br><br><b>1</b>은 골대의 어디쯤일까요?")) + sTimer(7) + sGuide()],
 ["해보기", "변수를 수정해요", sText("<b>수정</b>은 이미 있는 코드를 필요에 맞게 바꾸는 거예요.") + sTable(["위치 값", "예측한 자리", "골키퍼가 실제로 간 자리"], [["−1", "", ""], ["0", "", ""], ["0.5", "", ""], ["1", "", ""]]) + sTip("값은 −1에서 1 사이로 골라요. 한 판이 끝나면 골키퍼와 키커를 손으로 제자리에 돌려놓아요.")],
 ["탐구 질문", "우리 모둠은 무엇이 궁금한가요?", sAsk("6-2")],
 ["다듬기", "비밀 작전! 골 넣기 대결", sTeam("골키퍼와 키커의 유니폼을 만들고, 골이 들어갈 만한 곳에 키커를 놓아요.", "색마다 다른 위치 값을 정하고, 상대가 모르게 색을 스캔해 골키퍼를 준비해요.") + sTip("공은 살살! 한 판이 끝날 때마다 역할을 바꿔요.")],
 ["도전", "🚀 변수를 하나 더! 점수판", sTwo(sCode([[0, "[막은 횟수]를 0으로 정하기"], [0, "공을 막았을 때", 1], [1, "[막은 횟수]에 1 더하기", 1]], "슈도코드"), sText("‘위치’와 ‘막은 횟수’는 서로 다른 상자예요.<br><br>하나를 바꿔도 다른 하나는 그대로예요.")) + sTip("❓ ‘0으로 정하기’를 슛마다 실행하면 점수판은 어떻게 될까요?")],
 ["기록하기", "경기 기록표", sTable(["슛", "위치 변수의 값", "키커가 찬 곳", "결과"], [["1", "", "왼쪽 / 가운데 / 오른쪽", "막음 / 골"], ["2", "", "왼쪽 / 가운데 / 오른쪽", "막음 / 골"], ["3", "", "왼쪽 / 가운데 / 오른쪽", "막음 / 골"]]) + sTip("더 많이 막은 값이 있나요? 세 번만으로 자신 있게 말할 수 있을까요?")],
 ["정리", "변수로 설명해요", sText("“<b>위치</b> 변수를 <b>____</b> 에서 <b>____</b> (으)로 바꾸었더니<br>골키퍼가 <b>__________</b> 했다.”") + sTip("다음 시간 예고 🎧 DJ는 같은 멜로디를 어떻게 여러 번 불러낼까요?")]
],
"6-3": [
 ["여는 이야기", "🎧 DJ는 언제 멜로디를 틀까?", sText("DJ는 버튼과 손잡이로 비트와 멜로디를 <b>원하는 순간에</b> 불러내요.<br>같은 비트를 여러 번 쓰기도 하지요.") + sTip("🗣️ 어떤 소리를 섞어 보고 싶나요? 책상을 두드려 짧은 비트를 만들어 봐요.")],
 ["핵심 개념", "함수: 한 번 만들고, 여러 번 부르기", sTwo(sCode([[0, "[멜로디] 정의하기", 1], [1, "기타 소리 1박자"], [1, "높은 기타 소리 1박자"]], "① 만들기"), sCode([[0, "[빨강]이 감지됐을 때"], [1, "[멜로디] 부르기", 1], [0, "[초록]이 감지됐을 때"], [1, "[비트] 부르기", 1]], "② 부르기(호출)")) + sTip("만들기만 하고 부르지 않으면 아무 소리도 나지 않아요.")],
 ["체험하기", "함수를 불러 음악을 만들어요", sSim("fn")],
 ["조립과 예측", "DJ 콘솔을 만들어요", sCards([["💿", "회전판", "모터 바퀴가 판을 돌려요"], ["🎛️", "컨트롤러", "레버를 움직여 신호를 보내요"], ["🚃", "색 트랙", "센서가 지나가며 색을 읽어요"], ["🎚️", "돌리는 손잡이", "모터 양쪽 휠을 손으로 돌려 신호를 보내요"]]) + sTip("어떤 부품으로 어떤 함수를 부르면 좋을까요?") + sTimer(7) + sGuide()],
 ["이름 짓기", "좋은 함수 이름, 아쉬운 이름", sTwo(sCards([["👍", "무슨 일을 하는지 보여요", "신나는비트 · 원판돌리기 · 마무리멜로디"]]), sCards([["👎", "열어 봐야 알아요", "함수1 · ㅋㅋㅋ · 아무거나"]])) + sTip("짝에게 이름만 말해 줬을 때 하는 일을 맞히면 좋은 이름이에요.")],
 ["해결 도우미", "공연이 멈췄다면", sFix([["회전판이 안 돌아요", "모터 바퀴가 판에 잘 닿는지, 다른 곳에 걸리지 않는지 봐요."], ["소리가 안 나요", "함수를 만들기만 하고 부르지 않은 건 아닌지 봐요."], ["엉뚱할 때 소리가 나요", "함수를 부르는 이벤트의 색이나 조건을 확인해요."]])],
 ["탐구 질문", "우리 모둠은 무엇이 궁금한가요?", sAsk("6-3")],
 ["아이디어 나누기", "영감을 얻고, 출처를 밝혀요", sText("다른 모둠의 음악을 듣고 마음에 드는 아이디어를 얻어도 좋아요.<br>대신 <b>누구의 생각인지</b> 꼭 밝혀요.") + sTip("“우리의 <b>______</b> 함수는 <b>______</b> 모둠의 <b>______</b> 에서 아이디어를 얻었습니다.”")],
 ["다듬기", "최고의 DJ 콘솔!", sTeam("콘솔의 부품을 바꾸거나 더해 연주하기 편하게 고쳐요.", "새 함수를 만들고, 언제 부를지 이벤트를 정해요.")],
 ["기록하기", "우리 모둠 함수 사전", sTable(["함수 이름", "하는 일", "언제 부르나요?", "아이디어 출처"], [["멜로디", "", "", ""], ["비트", "", "", ""], ["(새 함수)", "", "", ""]]) + sTip("함수 하나의 내용을 바꾸면 부르는 곳이 모두 함께 바뀌어요. 직접 확인해 봐요.")],
 ["정리", "함수로 설명해요", sText("“<b>________</b> 함수는 <b>________</b> 을(를) 하고,<br><b>________</b> 일 때 부른다.”") + sTip("다음 시간 예고 🕺 내가 직접 AI를 가르칠 수 있을까요?")]
],
"6-4": [
 ["여는 이야기", "🕺 AI의 댄스 트레이너가 되어 주세요", sText("춤을 가르쳐 주는 앱은 수많은 동작을 보고 배웠어요.<br>오늘은 내가 AI에게 <b>우리만의 동작</b>을 가르쳐요.") + sTip("🗣️ 아는 춤 하나를 골라 작은 동작으로 나누고, 동작마다 이름을 붙여 봐요.")],
 ["핵심 개념 ①", "클래스: 자료를 나누는 이름표", sTwo(`<div class="sFigs">${poseFig(165, 165, "팔 올리기")}${poseFig(12, 12, "팔 내리기")}</div>`, sText("<b>클래스</b>는 자료의 종류예요.<br>오늘은 두 가지부터 시작해요.<br><br>🏷️ 팔 올리기 &nbsp; 🏷️ 팔 내리기")) + sTip("‘팔 동작’처럼 넓은 이름보다 ‘오른팔 올리기’처럼 또렷한 이름이 AI에게 더 도움이 돼요.")],
 ["훈련 과정", "AI 훈련은 돌고 돌아요", sSeq(["📸 클래스마다 예시 5개 이상 모으기", "🧠 모델 훈련하기", "📝 새 포즈로 시험하기", "🔍 틀린 까닭 찾기", "➕ 예시 보충하기"]) + sTip("다섯 번째가 끝나면 다시 두 번째로! 한 번에 완벽한 AI는 없어요.")],
 ["예측하기", "이 예시로 훈련하면 어떻게 될까?", sTwo(sCards([["🅰️", "가 모둠", "한 친구가 똑같은 자세로 5번<br>‘올리기’와 ‘내리기’가 확실히 달라요"]]), sCards([["🅱️", "나 모둠", "다섯 친구가 한 번씩<br>팔을 어중간하게 든 예시가 섞였어요"]])) + sTip("각 모둠의 AI는 누구의, 어떤 포즈를 잘 틀릴까요?")],
 ["조립하기", "로봇 댄서를 준비해요", sCards([["🎯", "모터 0 맞추기", "모터의 검은 점을 나란히 맞추면 내 동작을 더 정확히 따라 해요"], ["📷", "카메라 확인", "몸 전체가 화면에 들어오는지 봐요"], ["🤝", "모두 함께", "하기 어려운 포즈는 다른 포즈로 바꾸거나 친구가 대신해요"]]) + sTip("🔒 Coding Canvas는 사진을 저장하지 않고, 몸의 지점 자료만 기기 안에서 써요.") + sTimer(7) + sGuide()],
 ["핵심 개념 ②", "편향: 한쪽으로 치우친 자료", sCards([["🧍", "한 사람만", "키나 팔 길이가 다른 친구를 잘 못 알아봐요"], ["📏", "한 거리에서만", "더 멀리 서면 못 알아볼 수 있어요"], ["👯", "너무 비슷한 클래스", "두 포즈를 구별하지 못해요"]]) + sTip("여러 사람이 예시를 모으면 치우침이 줄고 정확도가 올라가요.")],
 ["체험하기", "예시를 골고루 모아 보세요", sSim("bias")],
 ["탐구 질문", "우리 모둠은 무엇이 궁금한가요?", sAsk("6-4")],
 ["기록하기", "정확도를 재요", sTable(["시험한 사람", "처음 (10번 중)", "보충한 예시", "보충 후 (10번 중)"], [["훈련에 참여한 친구", "", "", ""], ["참여하지 않은 친구", "", "", ""]]) + sTip("정확도 = 맞힌 횟수 ÷ 시험한 횟수. 10번 중 7번이면 70%예요.")],
 ["다듬기", "정확도를 끌어올려라", sTeam("춤에 어울리는 주제를 정해 무대를 꾸며요.", "예시를 보충해 정확도를 높이거나 새 클래스를 더해요. 왼팔과 오른팔을 따로 움직여도 좋아요.")],
 ["함께 생각하기", "AI가 틀리면 누가 불편할까?", sCards([["🚪", "얼굴 인식 문", "어떤 사람에게만 문이 안 열린다면?"], ["🗣️", "음성 비서", "어린이 목소리를 잘 못 알아듣는다면?"], ["🧑‍🦽", "동작 인식 게임", "앉아서 움직이는 사람을 못 알아본다면?"]]) + sTip("하나를 골라 ‘어떤 자료를 더 모아야 할까?’를 이야기해요.")],
 ["정리", "트레이너의 한마디", sText("“정확도를 높이려고 <b>____________</b> 예시를 더 모았다.<br>시간이 더 있다면 <b>____________</b> 을(를) 해 보고 싶다.”") + sTip("다음 시간 예고 🔐 포즈로 여는 보안 시스템을 설계해 볼까요?")]
],
"6-5": [
 ["여는 이야기", "🔐 소중한 것을 어떻게 지킬까?", sText("자물쇠에는 열쇠가, 휴대폰에는 암호가 있어요.<br>오늘의 열쇠는 <b>내 몸의 포즈</b>예요!") + sTip("🗣️ 집과 학교에서 볼 수 있는 보안 장치를 찾아봐요. 누구는 들어가고, 누구는 못 들어가나요?")],
 ["계획하기", "세 가지를 먼저 정해요", sCards([["👤", "누구를 위해?", "쓸 사람은 누구이고 무엇이 필요한가요?"], ["💎", "무엇을, 왜?", "지키고 싶은 물건과 까닭을 정해요"], ["🤝", "어떻게 협력?", "조립과 AI 훈련을 누가 맡고 언제 바꿀까요?"]]) + sTip("⚖️ 좋은 보안은 두 가지를 함께 지켜요. 다른 사람은 못 열고, 써야 할 사람은 쉽게 열 수 있어야 해요.")],
 ["코드 들여다보기", "포즈 암호의 뼈대", sTwo(sCode([[0, "[맞힌 수]와 [틀린 수]를 0으로 정하기"], [0, "[맞힌 수]가 3이 될 때까지 반복", 1], [1, "만약 포즈가 다음 암호와 같으면", 1], [2, "[맞힌 수]에 1 더하기"], [1, "아니면"], [2, "[틀린 수]에 1 더하기"], [0, "[잠금 열기] 부르기", 1]], "슈도코드"), sText("루프, 조건문, 변수, 함수, AI가<br>모두 들어 있어요. 찾았나요?")) + sTip("❓ 3번 틀리면 경보를 울리고 싶어요. 어디에 무엇을 넣을까요?")],
 ["체험하기", "암호가 길어지면 얼마나 안전할까?", sSim("lock")],
 ["시제품 만들기", "먼저 만들고, 시험하며 고쳐요", sText("<b>시제품(프로토타입)</b>은 계속 고쳐 나갈 첫 번째 작품이에요. 완벽하지 않아도 괜찮아요.") + sTeam("상자나 문처럼 잠기고 열리는 장치를 만들어요.", "암호가 될 포즈를 AI에게 훈련시키고 시험해요.")],
 ["마지막 점검", "안전하고, 공평한가요?", sCards([["🛡️", "안전", "암호를 모르는 친구가 열 수 있나요?"], ["🙆", "쉬운 접근", "써야 할 사람이 어려움 없이 할 수 있는 포즈인가요?"], ["⚖️", "공평", "여러 사람의 예시로 훈련해 편향을 줄였나요?"], ["🆘", "비상 계획", "시연이 안 되면 보여 줄 기록이 있나요?"]])],
 ["개념 연결", "작품 속에 무엇이 들어 있나요?", sTable(["개념", "포즈 암호에서는", "우리 작품에서는"], [["루프", "암호가 끝날 때까지 되풀이", ""], ["조건문·변수", "포즈를 확인하고 맞힌 수를 기억", ""], ["함수", "‘잠금 열기’를 만들어 부르기", ""], ["AI", "카메라로 포즈를 분류", ""]])],
 ["발표 방법", "발표자 2명, 앰배서더 2명", sTwo(sCards([["🎤", "발표자는 자리를 지켜요", "“____을(를) 지키는 시스템입니다.”<br>“____이(가) 쉽게 열 수 있게 했습니다.”"]]), sCards([["🚶", "앰배서더는 다른 모둠으로", "“____한 점이 마음에 들었어요.”<br>“만약 ____을(를) 해 본다면 어떨까요?”"]])) + sTip("앰배서더는 듣고 온 아이디어를 우리 모둠에 전해요. 다음 바퀴에는 역할을 바꿔요.")],
 ["발표 시간", "발표 타이머", sSim("timer")],
 ["피드백 모으기", "무엇을 듣고, 무엇을 바꿀까?", sSeq(["👂 어떤 말을 들었나요?", "💡 새로운 아이디어는?", "🔧 다음에 고칠 한 가지는?"])],
 ["정리", "다음 버전 계획서", sText("“받은 의견 가운데 <b>____________</b> 을(를) 받아들여<br>다음에는 <b>____________</b> 을(를) 고치겠다.”") + sTip("5차시 동안 가장 크게 자란 점도 한 문장으로 남겨요.")]
]
};

/* ---------- 체험 도구: SIM.이름(칸) ---------- */
const simBtn = (t, act, cls = "sub") => `<button class="${cls}" data-act="${act}">${t}</button>`;
const simStep = (label, id, v) => `<div class="simStep"><span>${label}</span><button class="sub" data-act="${id}-" aria-label="${label} 줄이기">−</button><b>${v}</b><button class="sub" data-act="${id}+" aria-label="${label} 늘리기">＋</button></div>`;
const clampN = (n, a, b) => Math.max(a, Math.min(b, n));
/* 그리기 함수와 동작 함수를 받아 누를 때마다 다시 그림 */
function simRun(box, draw, act) {
  const paint = () => { const f = document.activeElement, key = f && box.contains(f) ? f.dataset.act : null; box.innerHTML = draw(); if (key) { const b = box.querySelector(`[data-act="${key}"]`); if (b) b.focus(); } };
  box.onclick = e => { const b = e.target.closest("[data-act]"); if (b) { act(b.dataset.act, paint); paint(); } };
  paint();
}
function poseFig(l, r, name) {
  const pt = (x, a) => { const t = a * Math.PI / 180; return [50 + x * (8 + 30 * Math.sin(t)), 42 + 30 * Math.cos(t)]; };
  const [lx, ly] = pt(-1, l), [rx, ry] = pt(1, r);
  return `<svg viewBox="0 0 100 115" role="img" aria-label="${name}"><g fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round"><path d="M50 38V72M50 72L36 106M50 72L64 106M42 42L${lx.toFixed(1)} ${ly.toFixed(1)}M58 42L${rx.toFixed(1)} ${ry.toFixed(1)}M42 42H58"/></g><circle cx="50" cy="22" r="11" fill="currentColor"/></svg>`;
}
let simAudio = null;
function beep(freq, at, len) {
  const o = simAudio.createOscillator(), g = simAudio.createGain();
  o.type = "triangle"; o.frequency.value = freq; o.connect(g); g.connect(simAudio.destination);
  g.gain.setValueAtTime(.18, at); g.gain.exponentialRampToValueAtTime(.001, at + len); o.start(at); o.stop(at + len);
}

const SIM = {
  order(box) {
    const right = ["🧾 주문 확인하기", "🍜 주방에서 음식 받기", "🚗 손님 테이블로 가기", "🔔 멈추고 도착 알리기", "↩️ 주방으로 돌아오기"], show = [3, 0, 4, 2, 1];
    let n = 0, msg = "먼저 할 일부터 차례로 눌러요.";
    simRun(box, () => `<div class="simRow">${show.map(i => `<button class="sub${i < n ? " done" : ""}" data-act="${i}">${i < n ? `<b>${i + 1}</b> ` : ""}${right[i]}</button>`).join("")}</div><p class="simMsg" aria-live="polite">${msg}</p>${n ? simBtn("처음부터", "r") : ""}`,
      a => { if (a === "r") { n = 0; msg = "먼저 할 일부터 차례로 눌러요."; return; } a = +a; if (a < n) return; if (a === n) { n++; msg = n === 5 ? "🎉 배달 성공! 이 순서를 그대로 슈도코드로 옮겨 봐요." : "좋아요! 그다음은?"; } else msg = "🤔 그 일을 지금 하면 어떤 문제가 생길까요? 다시 골라 봐요."; });
  },
  alarm(box) {
    let n = 0, on = false, t = null;
    const draw = () => `<div class="simTrack"><span style="left:${n % 12 < 6 ? (n % 12) * 18 : (12 - n % 12) * 18}%">⏰</span></div><p class="simMsg" aria-live="off">${on ? "삐! 도망가기! " : n ? "멈췄어요. " : "버튼을 누를 때까지 반복해요. "}반복한 횟수: <b>${n}번</b></p>${on ? simBtn("✋ 멈춤 버튼 누르기", "stop", "act") : simBtn("▶ 알람 시작", "go", "act")}`;
    simRun(box, draw, (a, paint) => {
      clearInterval(t); on = a === "go";
      if (on) { n = 0; t = setInterval(() => { if (!box.isConnected) return clearInterval(t); n++; paint(); }, 600); }
    });
  },
  event(box) {
    const C = ["파랑", "노랑", "초록", "빨강", "보라"], E = ["🟦", "🟨", "🟩", "🟥", "🟪"];
    let second = 4, msg = "색 막대를 스캔해 보세요. 두 번째 이벤트가 이상해요.";
    simRun(box, () => `<div class="simRow"><div class="simRule"><b>${E[0]} 파랑</b>이 감지됐을 때<br>→ 앞으로 가서 왼쪽으로 돌기</div><div class="simRule"><b>${E[second]} ${C[second]}</b>이 감지됐을 때<br>→ 앞으로 가서 오른쪽으로 돌기<br>${simBtn("이벤트 색 바꾸기", "fix")}</div></div><p class="simMsg" aria-live="polite">${msg}</p><div class="simRow">${[0, 1, 2, 3].map(i => simBtn(`${E[i]} ${C[i]} 스캔`, "s" + i)).join("")}</div>`,
      a => {
        if (a === "fix") { second = second === 4 ? 1 : second === 3 ? 4 : second + 1; msg = second === 4 ? "보라색 막대가 우리에게 있나요?" : `이제 ${C[second]} 막대를 스캔하면 어떻게 될까요?`; return; }
        const i = +a[1]; msg = i === 0 ? "🤖 파랑 감지! 앞으로 갔다가 왼쪽으로 돌아요." : i === second ? `🎉 ${C[i]} 감지! 앞으로 갔다가 오른쪽으로 돌아요. 버그를 고쳤어요.` : `😶 ${C[i]}을 기다리는 이벤트가 없어서 가만히 있어요.`;
      });
  },
  cond(box) {
    const C = [["빨강", "#e0342f"], ["파랑", "#2F55E8"], ["노랑", "#f0b400"]];
    let rule = 0, who = null;
    simRun(box, () => { const hit = who === rule; return `<div class="simRow"><span class="simMsg">만약</span>${simBtn(`<b style="color:${C[rule][1]}">${C[rule][0]}</b> 바꾸기`, "rule")}<span class="simMsg">이 감지되면 → 🎵 승리 소리</span></div><div class="simScene"><span>🔎</span><span class="simEye">${who === null ? "· · ·" : `<svg viewBox="0 0 40 50" width="46" height="56" aria-label="${C[who][0]} 미니피겨"><g fill="${C[who][1]}"><rect x="12" y="2" width="16" height="13" rx="4"/><path d="M8 17h24l3 17H5z"/><rect x="9" y="35" width="10" height="13"/><rect x="21" y="35" width="10" height="13"/></g></svg>`}</span></div><p class="simMsg" aria-live="polite">${who === null ? "미니피겨를 센서 앞으로 보내 보세요." : hit ? "조건이 <b>참</b> → 🎵 빰빠라밤! 승리 소리가 나요" : "조건이 <b>거짓</b> → 아무 일도 일어나지 않고 지나가요"}</p><div class="simRow">${C.map((c, i) => simBtn(`${c[0]} 미니피겨 보내기`, "w" + i)).join("")}</div>`; },
      a => { if (a === "rule") { rule = (rule + 1) % 3; who = null; } else who = +a[1]; });
  },
  pose(box) {
    const P = [["만세", 165, 165], ["Y자", 140, 140], ["날개", 90, 90], ["한 손 번쩍", 15, 165], ["차렷", 12, 12]];
    let pick = [0, 1];
    simRun(box, () => {
      const [a, b] = pick, two = pick.length === 2, d = two ? (Math.abs(P[a][1] - P[b][1]) + Math.abs(P[a][2] - P[b][2])) / 2 : 0;
      return `<div class="simRow">${P.map((p, i) => `<button class="simPose${pick.includes(i) ? " on" : ""}" data-act="${i}" aria-pressed="${pick.includes(i)}">${poseFig(p[1], p[2], p[0])}<b>${p[0]}</b></button>`).join("")}</div><p class="simMsg" aria-live="polite">${!two ? "비교할 포즈를 하나 더 골라요." : `‘${P[a][0]}’와 ‘${P[b][0]}’ : ` + (d < 40 ? "😵 팔 각도가 비슷해서 헷갈리기 쉬워요." : d < 80 ? "🤔 한쪽이나 일부만 달라서 가끔 헷갈릴 수 있어요." : "😎 모양이 확실히 달라서 구별하기 쉬워요.")}</p><p class="simNote">팔 각도만 비교한 모의 실험이에요. 실제 AI는 다르게 판단할 수 있어요.</p>`;
    }, a => { a = +a; pick = pick.includes(a) ? pick.filter(x => x !== a) : pick.length === 2 ? [pick[1], a] : [...pick, a]; });
  },
  nest(box) {
    let i = 3, o = 2;
    simRun(box, () => `<div class="simRow">${simStep("안쪽: 조금 올라가기", "i", i)}${simStep("바깥: 운행 횟수", "o", o)}</div><div class="simNest">${Array.from({ length: o }, (_, k) => `<div><small>${k + 1}번째 운행</small>${"🔼".repeat(i)}<b>⏬</b></div>`).join("")}</div><p class="simMsg" aria-live="polite">조금 올라가기 ${i} × ${o} = <b>${i * o}번</b>, 급강하 <b>${o}번</b></p>`,
      a => { if (a[0] === "i") i = clampN(i + (a[1] === "+" ? 1 : -1), 1, 6); else o = clampN(o + (a[1] === "+" ? 1 : -1), 1, 5); });
  },
  goal(box) {
    const P = [[-1, "왼쪽", "🟦"], [0, "가운데", "🟩"], [1, "오른쪽", "🟪"]];
    let pos = 0, ball = null, save = 0, shots = 0;
    simRun(box, () => `<div class="simRow"><div class="simBox"><small>위치</small><b>${pos}</b></div><div class="simBox"><small>막은 횟수</small><b>${save}<small style="display:inline"> / ${shots}</small></b></div></div><div class="simGoal">${P.map(p => `<span>${p[0] === pos ? "🧤" : ""}${p[0] === ball ? "⚽" : ""}</span>`).join("")}</div><p class="simMsg" aria-live="polite">${ball === null ? "색을 스캔해 위치 변수를 정하고, 슛을 받아 보세요." : ball === pos ? "막았다! 막은 횟수에 1 더하기" : "골! 막은 횟수는 그대로예요"}</p><div class="simRow">${P.map(p => simBtn(`${p[2]} 위치를 ${p[0]}(으)로`, "p" + p[0])).join("")}${simBtn("⚽ 슛 받기", "shoot", "act")}</div>`,
      a => { if (a === "shoot") { ball = Math.floor(Math.random() * 3) - 1; shots++; if (ball === pos) save++; } else { pos = +a.slice(1); ball = null; } });
  },
  fn(box) {
    const F = [["비트", "🥁", [196, 392, 196, 392]], ["효과음", "✨", [587, 587]], ["멜로디", "🎸", [330, 392, 494, 659]]];
    let song = [0, 0, 1, 2];
    simRun(box, () => `<div class="simRow">${F.map((f, i) => simBtn(`${f[1]} ${f[0]}() 부르기`, "f" + i)).join("")}</div><div class="simSong">${song.length ? song.map(i => `<span>${F[i][1]} ${F[i][0]}()</span>`).join("→") : "함수를 불러 곡을 만들어요"}</div><p class="simMsg" aria-live="polite">부르기 <b>${song.length}줄</b>로 소리 <b>${song.reduce((n, i) => n + F[i][2].length, 0)}개</b>를 연주해요</p><div class="simRow">${simBtn("▶ 연주하기", "play", "act")}${simBtn("하나 지우기", "del")}</div>`,
      a => {
        if (a === "del") song.pop();
        else if (a === "play") { try { simAudio = simAudio || new (window.AudioContext || window.webkitAudioContext)(); simAudio.resume(); let t = simAudio.currentTime + .05; song.forEach(i => F[i][2].forEach(h => { const len = .72 / F[i][2].length; beep(h, t, len); t += len; })); } catch (e) { toast("이 기기에서는 소리를 낼 수 없어요"); } }
        else if (song.length < 8) song.push(+a[1]); else toast("8번까지 부를 수 있어요");
      });
  },
  bias(box) {
    let n = 8, f = 0;
    const acc = (own, other) => Math.round(Math.min(95, 40 + 45 * (1 - Math.exp(-own / 4)) + 12 * (1 - Math.exp(-other / 5))));
    const bar = (t, v) => `<div class="simBar"><span>${t}</span><i><u style="width:${v}%"></u></i><b>${v}%</b></div>`;
    simRun(box, () => { const a = acc(n, f), b = acc(f, n), gap = Math.abs(a - b); return `<div class="simRow">${simStep("내가 만든 예시", "n", n)}${simStep("다른 친구들의 예시", "f", f)}</div>${bar("나를 시험", a)}${bar("친구를 시험", b)}<p class="simMsg" aria-live="polite">${gap > 15 ? "⚠️ 자료가 한 사람에게 치우쳤어요. 누구의 예시를 더 모아야 할까요?" : n + f < 8 ? "골고루 모았지만 아직 예시가 적어요." : "👍 골고루 모아서 누구든 잘 알아봐요."}</p><p class="simNote">이해를 돕는 모의 계산이에요. 실제 정확도는 직접 시험해서 재요.</p>`; },
      a => { const d = a[1] === "+" ? 2 : -2; if (a[0] === "n") n = clampN(n + d, 0, 14); else f = clampN(f + d, 0, 14); });
  },
  lock(box) {
    let k = 4, n = 3;
    simRun(box, () => `<div class="simRow">${simStep("쓸 수 있는 포즈 종류", "k", k)}${simStep("암호 길이", "n", n)}</div><div class="simBox"><small>만들 수 있는 암호</small><b>${(k ** n).toLocaleString()}가지</b></div><p class="simMsg" aria-live="polite">${Array(n).fill(k).join(" × ")} = ${(k ** n).toLocaleString()}</p><p class="simNote">같은 포즈를 여러 번 써도 된다고 할 때예요. 길수록 안전하지만 외우기는 어려워져요. 우리 모둠은 몇 개가 알맞을까요?</p>`,
      a => { const d = a[1] === "+" ? 1 : -1; if (a[0] === "k") k = clampN(k + d, 2, 6); else n = clampN(n + d, 1, 6); });
  },
  timer(box) {
    const mini = +box.dataset.min || 0;
    let total = mini ? mini * 60 : 120, left = total, t = null, end = 0;
    const fmt = s => Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
    const say = () => left === 0 ? "⏰ 시간이 다 됐어요!" : left <= 20 ? "마무리할 시간이에요" : mini === 5 ? "역할을 나누어 완성해요" : mini ? "조립 시간" : "발표 시간";
    /* 큰 화면 타이머: 닫아도 시간은 계속 흐름 */
    const big = open => {
      const d = $("bigTimer");
      if (open && !d.open) { d.style.cssText = themeVars(gradeView + "-" + lesson); d.showModal(); d.owner = box; }
      if (!d.open || d.owner !== box) return;
      if (!d.firstChild) d.innerHTML = `<p class="btSay" aria-live="polite"></p><div class="btTime" role="timer"></div><div class="btBar"><i></i></div><div class="btRow"><button data-b="go"></button><button data-b="re">↺ 처음부터</button><button data-b="x">작게 보기</button></div>`;
      d.classList.toggle("hot", left <= 20);
      d.querySelector(".btSay").textContent = say(); d.querySelector(".btTime").textContent = fmt(left);
      d.querySelector(".btBar i").style.width = left / total * 100 + "%"; d.querySelector("[data-b=go]").textContent = t ? "⏸ 잠시 멈춤" : "▶ 시작";
      d.onclick = e => { const b = e.target.closest("[data-b]"); if (!b) return; if (b.dataset.b === "x") return d.close(); box.querySelector(`[data-act="${b.dataset.b === "go" ? "go" : total}"]`).click(); };
    };
    simRun(box, () => { setTimeout(big); return `<button type="button" class="simClock${left <= 20 ? " hot" : ""}" data-act="big" title="누르면 크게 보여요" aria-label="남은 시간 ${fmt(left)}, 크게 보기">${fmt(left)} <span aria-hidden="true">⛶</span></button><p class="simMsg">${left === 0 ? (mini ? "⏰ 시간이 다 됐어요!" : "👏 시간이 다 됐어요. 큰 박수!") : t && left <= 20 ? "마무리할 시간이에요" : mini ? (mini === 5 ? "5분이 지나면 조립팀과 코딩팀이 역할을 바꿔요" : "조립 시간 " + mini + "분") : "질문 → 예측 → 시연 → 결과와 근거"}</p><div class="simRow">${simBtn(t ? "⏸ 잠시 멈춤" : "▶ 시작", "go", "act")}${mini ? simBtn("다시", String(mini * 60)) : simBtn("1분", "60") + simBtn("2분", "120") + simBtn("3분", "180")}</div>`; },
      (a, paint) => {
        if (a === "big") return big(true);
        if (a === "go" && !t) setTimeout(() => big(true));
        clearInterval(t);
        if (a === "go" && !t) {
          if (!left) left = total; end = Date.now() + left * 1000;
          t = setInterval(() => { if (!box.isConnected) return clearInterval(t); const v = Math.max(0, Math.ceil((end - Date.now()) / 1000)); if (v === left) return; left = v; if (!left) { clearInterval(t); t = null; } paint(); }, 200);
        } else { t = null; if (a !== "go") total = left = +a; }
      });
  }
};
/* ───── 활동 안내 슬라이드: 지금 할 일과 쓰는 방법. 차시마다 아래 순서로 끼워 넣음 ─────
   noteExamples: 차시별 탐구노트 예시 [질문, 예측, 과정과 결과, 설명] */
const noteExamples = {
  "5-1": ["색 막대를 더 멀리서 보여 주면 로봇이 알아볼까?", "멀어지면 못 알아볼 것 같아요. 왜냐하면 색이 흐리게 보일 것 같아서요.", "가까이에서는 3번 중 3번, 한 뼘 떨어지면 3번 중 0번 움직였어요.", "예측대로 멀면 못 알아봤어요. 센서는 가까운 색만 읽기 때문인 것 같아요."],
  "5-2": ["레버를 하나만 내려도 멈추게 하면 얼마나 빨리 끌까?", "더 빨리 끌 것 같아요. 왜냐하면 할 일이 하나 줄어드니까요.", "두 개일 때는 5초, 하나일 때는 2초 걸렸어요.", "예측이 맞았어요. 하지만 너무 쉽게 꺼져서 잠은 덜 깰 것 같아요."],
  "5-3": ["캐릭터가 빨리 지나가도 센서가 알아볼까?", "빠르면 놓칠 것 같아요. 왜냐하면 색을 볼 시간이 짧으니까요.", "천천히는 5번 중 5번, 빨리는 5번 중 2번 소리가 났어요.", "예측대로 빠르면 놓쳤어요. 그래서 센서 앞에서 천천히 지나는 규칙을 만들었어요."],
  "5-4": ["팔을 반만 올려도 AI가 알아볼까?", "못 알아볼 것 같아요. 왜냐하면 배운 포즈와 다르니까요.", "끝까지 올리면 5번 중 5번, 반만 올리면 5번 중 1번 알아봤어요.", "예측이 거의 맞았어요. AI는 배운 자료와 비슷할 때 더 잘 알아봐요."],
  "5-5": ["네 번의 탐구 가운데 가장 궁금했던 질문", "그때 우리가 했던 예측", "시험한 횟수와 결과를 숫자로", "예측과 달랐던 점과 그 까닭"],
  "6-1": ["몇 번 나누어 올라가야 가장 떨릴까?", "5번이 가장 떨릴 것 같아요. 왜냐하면 오래 기다리게 되니까요.", "3번은 별점 3점, 5번은 5점, 6번은 4점이었어요.", "예측이 맞았어요. 너무 많이 나누면 오히려 지루해졌어요."],
  "6-2": ["어느 위치 값이 가장 많이 막을까?", "0이 가장 많이 막을 것 같아요. 왜냐하면 가운데로 많이 찰 것 같아서요.", "10번씩 해 보니 −1은 3번, 0은 5번, 1은 2번 막았어요.", "예측이 맞았어요. 하지만 상대가 바뀌면 결과도 달라질 수 있어요."],
  "6-3": ["함수 하나를 바꾸면 곡이 얼마나 달라질까?", "많이 달라질 것 같아요. 왜냐하면 비트 함수를 여러 번 부르니까요.", "비트 함수에서 소리 하나를 바꾸니 곡의 네 곳이 바뀌었어요.", "예측이 맞았어요. 함수는 한 곳만 고쳐도 부르는 곳이 모두 바뀌어요."],
  "6-4": ["친구의 예시를 더하면 친구도 잘 알아볼까?", "더 잘 알아볼 것 같아요. 왜냐하면 AI가 친구 모습도 배우니까요.", "더하기 전 10번 중 4번, 더한 뒤 10번 중 8번 맞혔어요.", "예측이 맞았어요. 여러 사람의 예시를 모으니 치우침이 줄었어요."],
  "6-5": ["우리 보안 시스템으로 풀고 싶었던 질문", "누가 열 수 있고 누가 못 열지 한 예측", "여러 친구가 열어 본 횟수와 결과를 숫자로", "예측과 달랐던 점과 다음에 고칠 점"]
};
const doWho = (who, menu) => `<div class="doPath"><span>${who}</span><b>${menu}</b><i>→</i><b>${lesson}차시</b><i>→</i>`;
const doCard = (n, t, how, ex) => `<div class="doCard"><h3><em>${n}</em>${t}</h3><p>${how}</p><p class="doEx"><b>${view === "slides" && noteExamples[gradeView + "-" + lesson].includes(ex) && lesson === 5 ? "적을 것" : "예"}</b> ${ex}</p></div>`;
const DO = {
  note1: k => `${doWho("👥 모둠이 함께, 기록관이 입력", "🛠️ 탐구노트")}<b>1번과 2번 쓰기</b></div><div class="doGrid">${doCard(1, "우리 모둠의 탐구 질문", "“<u>무엇</u>을 바꾸면 <u>무엇</u>이 어떻게 달라질까?”", noteExamples[k][0])}${doCard(2, "예측", "“<u>이렇게</u> 될 것 같아요. 왜냐하면 <u>까닭</u>.”", noteExamples[k][1])}</div>`,
  note2: k => `${doWho("👥 모둠이 함께, 기록관이 입력", "🛠️ 탐구노트")}<b>3번과 4번 쓰고 저장</b></div><div class="doGrid">${doCard(3, "탐구 과정과 결과", "“<u>몇 번</u> 해 보니 <u>몇 번</u> 됐어요.” 숫자로 적어요.", noteExamples[k][2])}${doCard(4, "설명", "예측과 결과를 견주어요. “<u>까닭</u> 때문인 것 같아요.”", noteExamples[k][3])}</div>`,
  noteAll: k => `${doWho("👥 모둠이 함께, 기록관이 입력", "🛠️ 탐구노트")}<b>네 칸 쓰고 저장</b></div><div class="doGrid">${doCard(1, "탐구 질문", "무엇이 궁금했나요?", noteExamples[k][0])}${doCard(2, "예측", "어떻게 될 줄 알았나요?", noteExamples[k][1])}${doCard(3, "과정과 결과", "실제로 어떻게 됐나요?", noteExamples[k][2])}${doCard(4, "설명", "왜 그렇게 됐을까요?", noteExamples[k][3])}</div>`,
  review: k => `${doWho("🙋 혼자서, 내 생각으로", "⭐ 돌아보기")}<b>세 칸 쓰고 저장</b></div><div class="doGrid three">${doCard(1, "내 말로 한 문장", `“${LESSONS()[lesson - 1].words.slice(0, 2).join(", ")}” 같은 오늘의 단어를 넣어요.`, reviewExamples[k][0])}${doCard(2, "조건을 바꾸면?", "“만약 <u>무엇</u>을 바꾸면 <u>이렇게</u> 될 것 같아요. 왜냐하면…”", reviewExamples[k][1])}${doCard(3, "다음에 해 볼 것", "아쉬운 점이나 새로 궁금한 점에서 찾아요.", reviewExamples[k][2])}</div>`
};
const doSlide = (kind, tag, title) => [tag, title, `<div class="doBox" data-do="${kind}"></div>`];
for (const k in SLIDES) {
  const S = SLIDES[k], q = S.findIndex(x => x[0] === "탐구 질문"), show = S.findIndex(x => x[0] === "근거 고르기" || x[0] === "개념 연결");
  if (q >= 0) { S.splice(q + 1, 0, doSlide("note1", "지금 할 일", "✍️ 탐구노트에 질문과 예측을 써요")); S.splice(S.length - 1, 0, doSlide("note2", "지금 할 일", "📊 탐구노트에 결과와 설명을 써요")); }
  else S.splice(show + 1, 0, doSlide("noteAll", "지금 할 일", "✍️ 발표할 내용을 탐구노트에 정리해요"));
  S.push(doSlide("review", "지금 할 일", "⭐ 오늘을 돌아봐요"));
}
function startSims() {
  document.querySelectorAll("[data-do]").forEach(b => { const kind = b.dataset.do; b.innerHTML = DO[kind](gradeView + "-" + lesson) + (teach ? "" : `<button class="act" onclick="go('${kind === "review" ? "review" : "note"}');scrollTo(0,0)">${kind === "review" ? "⭐ 돌아보기 쓰러 가기" : "🛠️ 탐구노트 쓰러 가기"} →</button>`); });
  document.querySelectorAll("[data-guide]").forEach(b => { const key = gradeView + "-" + lesson; b.innerHTML = officialGuide(key) + guideViewerHtml(key); selectGuide(1); });
  document.querySelectorAll("[data-ask]").forEach(b => { b.innerHTML = askHtml(LESSONS()[lesson - 1]); });
  document.querySelectorAll("[data-sim]").forEach(b => SIM[b.dataset.sim](b)); }
/* 수업 자료 화면에서 ← → 키로 넘기기 */
document.addEventListener("keydown", e => {
  if (view !== "slides" || $("bigTimer").open || e.altKey || e.ctrlKey || e.metaKey || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || document.querySelector("dialog[open]")) return;
  if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); slide++; render(); }
  if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); slide--; render(); }
});
/* ───── 차시별 파스텔 색과 그림 ─────
   THEME: [배경1, 배경2, 중간색, 진한색(글자용)]. ART: 200×200 그림(직접 그림) */
const THEME = {
  "5-1": ["#FFDCC9", "#FFF0C2", "#FFBC9C", "#B8401A"], "5-2": ["#FFEFB0", "#D3EEFF", "#FFD25E", "#875400"],
  "5-3": ["#CBF4E0", "#DFEEFF", "#8BDDB8", "#0A6F4D"], "5-4": ["#E3D8FF", "#FFDFF0", "#C0AAFF", "#653BBE"],
  "5-5": ["#FFD5E3", "#FFEFCB", "#FFA6C4", "#B72A60"], "6-1": ["#CAE7FF", "#E6DCFF", "#8DC8FF", "#1A5DAC"],
  "6-2": ["#D9F5BD", "#FFF3BC", "#A8DC74", "#3B6C10"], "6-3": ["#F4D2FF", "#D0F1FF", "#DD9BF4", "#8C2C98"],
  "6-4": ["#C3F2EF", "#DCE6FF", "#7DDAD4", "#0A6B6A"], "6-5": ["#D6DCFF", "#FFE0EC", "#A3B0FF", "#3B49B2"]
};
const svgArt = s => `<svg viewBox="0 0 200 200" aria-hidden="true"><g stroke="#3A3556" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="#fff">${s}</g></svg>`;
const face = (x, y) => `<circle cx="${x - 13}" cy="${y}" r="4" fill="#3A3556"/><circle cx="${x + 13}" cy="${y}" r="4" fill="#3A3556"/><path d="M${x - 8} ${y + 11}q8 8 16 0" fill="none"/><path d="M${x - 27} ${y + 9}h.1M${x + 27} ${y + 9}h.1" stroke="#FF9DB5" stroke-width="10"/>`;
const ART = {
  "5-1": svgArt(`<path d="M84 38V22"/><circle cx="84" cy="18" r="6" fill="#FF8E6E"/><rect x="46" y="38" width="76" height="58" rx="20"/>${face(84, 62)}<path d="M52 98h64l10 60H42z" fill="#8EDCC4"/><path d="M84 110l-14-8v16zM84 110l14-8v16z" fill="#FF8E6E"/><path d="M116 112q34 4 34-26" fill="none"/><path d="M118 84h64"/><path d="M126 82a24 24 0 0 1 48 0z" fill="#FFD66B"/><circle cx="150" cy="54" r="4" fill="#3A3556"/><path d="M50 112q-18 16-10 34" fill="none"/><circle cx="62" cy="170" r="14" fill="#C9B8FF"/><circle cx="106" cy="170" r="14" fill="#C9B8FF"/>`),
  "5-2": svgArt(`<path d="M14 84h22M6 108h26M16 132h20" fill="none"/><path d="M66 52a22 22 0 0 1 34-20zM156 52a22 22 0 0 0-34-20z" fill="#FF9DB5"/><circle cx="111" cy="102" r="60" fill="#FFF7D9"/><path d="M111 102V66M111 102l22 12" fill="none"/><circle cx="96" cy="126" r="3.5" fill="#3A3556"/><circle cx="126" cy="126" r="3.5" fill="#3A3556"/><path d="M104 138q7 7 14 0" fill="none"/><circle cx="82" cy="172" r="14" fill="#8FD0FF"/><circle cx="140" cy="172" r="14" fill="#8FD0FF"/>`),
  "5-3": svgArt(`<path d="M60 66h80q42 0 46 58 0 32-20 32-14 0-26-24H60q-12 24-26 24-20 0-20-32 4-58 46-58z" fill="#A9EBCF"/><path d="M58 84v28M44 98h28" stroke-width="9"/><circle cx="142" cy="86" r="8" fill="#FF9DB5"/><circle cx="142" cy="112" r="8" fill="#FFD66B"/><circle cx="129" cy="99" r="8" fill="#8FD0FF"/><circle cx="155" cy="99" r="8" fill="#C9B8FF"/><path d="M100 66V44q0-14 16-14" fill="none"/><path d="M36 30l5 10 11 1-8 8 2 11-10-5-10 5 2-11-8-8 11-1z" fill="#FFD66B"/>`),
  "5-4": svgArt(`<rect x="64" y="34" width="72" height="54" rx="20"/>${face(100, 56)}<rect x="70" y="92" width="60" height="52" rx="14" fill="#C9B8FF"/><path d="M70 104Q36 96 34 58M130 104q34-8 36-46" fill="none"/><circle cx="34" cy="52" r="9" fill="#FFD66B"/><circle cx="166" cy="52" r="9" fill="#FFD66B"/><path d="M86 144l-10 34h-12M114 144l12 34h12" fill="none"/><path d="M24 118v24M24 118l14-4v22" fill="none"/><circle cx="19" cy="143" r="6" fill="#FF9DB5"/><circle cx="33" cy="137" r="6" fill="#FF9DB5"/>`),
  "5-5": svgArt(`<rect x="76" y="22" width="48" height="78" rx="24" fill="#FF9DB5"/><path d="M80 48h40M80 66h40" fill="none"/><path d="M58 82q0 42 42 42t42-42M100 124v32" fill="none"/><path d="M66 176q0-20 34-20t34 20z" fill="#FFD66B"/><path d="M30 44l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1zM170 100l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1z" fill="#FFE59A"/><path d="M160 40q12-14 22 0M160 40v18M182 40v14" fill="none"/>`),
  "6-1": svgArt(`<rect x="86" y="16" width="28" height="154" rx="8" fill="#FFE59A"/><path d="M86 44h28M86 68h28M86 144h28" fill="none"/><rect x="56" y="88" width="88" height="44" rx="14" fill="#8FD0FF"/><circle cx="78" cy="80" r="13"/><circle cx="122" cy="80" r="13"/><path d="M73 80h.1M83 80h.1M117 80h.1M127 80h.1" stroke-width="6"/><path d="M66 66l-8-14M134 66l8-14" fill="none"/><path d="M48 184q6-16 52-16t52 16z" fill="#A9EBCF"/><path d="M168 74v52m-10-12 10 12 10-12" fill="none" stroke="#FF8E6E"/>`),
  "6-2": svgArt(`<path d="M18 160V44h164v116" fill="none" stroke-width="8"/><path d="M46 48v108M74 48v108M126 48v108M154 48v108M22 76h156M22 104h156M22 132h156" stroke="#CFE3BE" stroke-width="3"/><circle cx="100" cy="82" r="22"/><circle cx="92" cy="80" r="3" fill="#3A3556"/><circle cx="108" cy="80" r="3" fill="#3A3556"/><path d="M94 89q6 6 12 0" fill="none"/><rect x="80" y="106" width="40" height="40" rx="10" fill="#FFB37E"/><path d="M80 114L50 94M120 114l30-20M90 146v18M110 146v18" fill="none"/><circle cx="46" cy="90" r="11" fill="#FFD66B"/><circle cx="154" cy="90" r="11" fill="#FFD66B"/><circle cx="160" cy="172" r="16"/><path d="M160 164l8 6-3 9h-10l-3-9z" fill="#3A3556"/>`),
  "6-3": svgArt(`<rect x="14" y="70" width="172" height="92" rx="18" fill="#E9C6F8"/><circle cx="58" cy="114" r="32" fill="#6C6390"/><circle cx="58" cy="114" r="11" fill="#FFD66B"/><circle cx="142" cy="114" r="32" fill="#6C6390"/><circle cx="142" cy="114" r="11" fill="#8FD0FF"/><path d="M100 86v52" fill="none"/><rect x="91" y="104" width="18" height="12" rx="4" fill="#FF9DB5"/><path d="M52 48V22l28-6v26" fill="none"/><circle cx="44" cy="49" r="8" fill="#FF9DB5"/><circle cx="72" cy="43" r="8" fill="#FF9DB5"/><path d="M140 52V26" fill="none"/><circle cx="132" cy="53" r="8" fill="#A9EBCF"/><path d="M140 26q14 2 14 14" fill="none"/>`),
  "6-4": svgArt(`<rect x="22" y="26" width="156" height="112" rx="16" fill="#E2FAF8"/><circle cx="100" cy="58" r="13" fill="#FFB37E"/><path d="M100 72v32M100 78L72 54M100 78l28-24M100 104l-14 24M100 104l14 24" fill="none" stroke-width="7"/><path d="M72 54h.1M128 54h.1M100 78h.1M100 104h.1" stroke="#FF8E6E" stroke-width="13"/><path d="M36 54V40h14M164 54V40h-14M36 110v14h14M164 110v14h-14" fill="none" stroke="#0A9A95"/><path d="M100 138v24M66 172h68" fill="none"/><rect x="140" y="146" width="48" height="26" rx="8" fill="#FFD66B"/><path d="M152 159l7 7 13-14" fill="none"/>`),
  "6-5": svgArt(`<path d="M64 88V62q0-38 36-38t36 38v26" fill="none" stroke-width="13"/><path d="M64 88V62q0-38 36-38t36 38v26" fill="none" stroke="#C3CCFF" stroke-width="5"/><rect x="42" y="84" width="116" height="92" rx="24" fill="#B4BFFF"/>${face(100, 118)}<circle cx="100" cy="152" r="7" fill="#FFD66B"/><path d="M100 156v10"/><path d="M26 52l4 8 9 1-7 6 2 9-8-4-8 4 2-9-7-6 9-1zM174 52l4 8 9 1-7 6 2 9-8-4-8 4 2-9-7-6 9-1z" fill="#FFE59A"/>`)
};
const themeVars = k => { const [a, b, m, d] = THEME[k]; return `--a:${a};--b:${b};--m:${m};--d:${d}`; };
