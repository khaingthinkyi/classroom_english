// G6 Classroom English workbook (ScholarsVista) — 50 expression sets.
// Numbering, order and units follow the workbook PDF ("assignment assets.pdf").
// Each set is a two-line exchange. `role` is who says the line:
//   'T' = teacher, 'S' = student. Units 1–6 start with the teacher.
//   Unit 7 is student-initiated, so the student speaks first. (The PDF marks
//   those first lines "T", but they are the student's questions.)

export const UNITS = [
  { id: 1, en: 'Warm-up', ko: '수업 시작' },
  { id: 2, en: 'Input', ko: '새로운 내용 이해' },
  { id: 3, en: 'Practice', ko: '학습활동 및 연습' },
  { id: 4, en: 'Output', ko: '학습내용 및 생각 표현' },
  { id: 5, en: 'Closure', ko: '복습 및 수업 마무리' },
  { id: 6, en: 'Zoom Classroom', ko: '온라인 수업 환경' },
  { id: 7, en: 'Student-initiated', ko: '학생 주도 질문 및 도움 요청' },
];

const T = (en, ko) => ({ role: 'T', en, ko });
const S = (en, ko) => ({ role: 'S', en, ko });

const WORKBOOK = [
  // Unit 1 · Warm-up
  { id: 1, unit: 1, lines: [
    T('Good morning! What’s a question you’ve been thinking about lately?', '좋은 아침이에요! 요즘 생각하고 있는 질문이 있나요?'),
    S('I’ve been wondering whether robots will replace some jobs.', '로봇이 일부 일자리를 대신하게 될지 궁금했어요.') ] },
  { id: 2, unit: 1, lines: [
    T('How’s everyone doing? Are you ready to debate?', '다들 어때요? 토론할 준비 됐나요?'),
    S('I’m doing well, and I’ve prepared my arguments.', '잘 지내요. 제 주장도 준비했어요.') ] },
  { id: 3, unit: 1, lines: [
    T('Let’s review. What makes an argument strong?', '복습해 봐요. 무엇이 논증을 설득력 있게 만드나요?'),
    S('A strong argument has a clear claim and reliable evidence.', '설득력 있는 논증에는 분명한 주장과 믿을 만한 근거가 있어요.') ] },
  { id: 4, unit: 1, lines: [
    T('Look at this headline. Is it a fact or an opinion?', '이 헤드라인을 보세요. 사실인가요, 의견인가요?'),
    S('It’s an opinion because it says “the best.”', '“the best”라는 표현이 있으니 의견이에요.') ] },
  { id: 5, unit: 1, lines: [
    T('Today’s question is: should students have homework? What’s your first reaction?', '오늘의 질문은 ‘학생에게 숙제가 필요한가’예요. 처음 드는 생각은 어때요?'),
    S('My first reaction is yes, but I want to hear other views.', '처음 드는 생각은 ‘필요하다’예요. 하지만 다른 의견도 들어 보고 싶어요.') ] },

  // Unit 2 · Input
  { id: 6, unit: 2, lines: [
    T('As you read, identify the author’s claim.', '읽으면서 글쓴이의 주장을 찾아보세요.'),
    S('The author claims that cities should plant more trees.', '글쓴이는 도시에 나무를 더 심어야 한다고 주장해요.') ] },
  { id: 7, unit: 2, lines: [
    T('Let’s analyze this source. Who wrote it, and why?', '이 자료를 분석해 봐요. 누가, 왜 썼을까요?'),
    S('A scientist wrote it to warn people about air pollution.', '한 과학자가 사람들에게 대기 오염을 경고하려고 썼어요.') ] },
  { id: 8, unit: 2, lines: [
    T('What’s the difference between a ratio and a fraction?', '비와 분수는 어떻게 다른가요?'),
    S('A ratio compares two amounts, while a fraction shows part of a whole.', '비는 두 양을 비교하고, 분수는 전체의 부분을 나타내요.') ] },
  { id: 9, unit: 2, lines: [
    T('Watch the video and note the main arguments on both sides.', '영상을 보고 양쪽의 주요 주장을 정리하세요.'),
    S('Okay. I’ll make two columns: for and against.', '네. 찬성과 반대 두 칸으로 나눠 정리할게요.') ] },
  { id: 10, unit: 2, lines: [
    T('How are renewable and nonrenewable resources different?', '재생 가능 자원과 재생 불가능 자원은 어떻게 다른가요?'),
    S('Renewable resources can be replaced naturally, but nonrenewable ones can run out.', '재생 가능 자원은 자연적으로 다시 채워지지만, 재생 불가능 자원은 고갈될 수 있어요.') ] },

  // Unit 3 · Practice
  { id: 11, unit: 3, lines: [
    T('Why is this invention called a turning point?', '이 발명이 왜 전환점이라고 불리나요?'),
    S('It’s a turning point because it changed how people lived and worked.', '사람들이 살고 일하는 방식을 바꿨기 때문에 전환점이에요.') ] },
  { id: 12, unit: 3, lines: [
    T('Let’s read the problem. What is it asking, and what is given?', '문제를 읽어 봐요. 무엇을 묻고, 무엇이 주어졌나요?'),
    S('It asks for the area, and it gives the length and the width.', '넓이를 묻고 있고, 가로와 세로의 길이가 주어졌어요.') ] },
  { id: 13, unit: 3, lines: [
    T('Find two pieces of evidence that support the claim.', '주장을 뒷받침하는 근거 두 가지를 찾으세요.'),
    S('Paragraph two gives a statistic, and paragraph four quotes an expert.', '두 번째 문단에는 통계가 있고, 네 번째 문단에는 전문가의 말이 인용되어 있어요.') ] },
  { id: 14, unit: 3, lines: [
    T('Solve the equation and explain each step.', '방정식을 풀고 각 단계를 설명하세요.'),
    S('First, I subtracted five from both sides. Then, I divided by two.', '먼저 양변에서 5를 뺐어요. 그다음 2로 나눴어요.') ] },
  { id: 15, unit: 3, lines: [
    T('Evaluate the source. Is it reliable?', '자료를 평가해 보세요. 믿을 만한가요?'),
    S('I think it’s reliable because it comes from a university website.', '대학 웹사이트에서 나온 자료라서 믿을 만하다고 생각해요.') ] },
  { id: 16, unit: 3, lines: [
    T('Work in pairs. One of you argues for, and the other argues against.', '짝과 함께 하세요. 한 명은 찬성, 한 명은 반대 입장에서 주장하세요.'),
    S('I’ll argue for it first, and then you can respond.', '내가 먼저 찬성 입장을 말할게. 그다음에 네가 반박해.') ] },
  { id: 17, unit: 3, lines: [
    T('Compare the two plans in the chart.', '표에서 두 계획을 비교하세요.'),
    S('Plan A is cheaper, but Plan B is faster.', 'A안은 더 싸지만, B안은 더 빨라요.') ] },
  { id: 18, unit: 3, lines: [
    T('Revise your thesis statement to make it clearer.', '주제문을 더 분명하게 고쳐 쓰세요.'),
    S('I changed it to “Schools should start later so students can sleep more.”', '“학생들이 더 잘 수 있도록 학교는 더 늦게 시작해야 한다”로 고쳤어요.') ] },
  { id: 19, unit: 3, lines: [
    T('Calculate the percentage and round to the nearest whole number.', '백분율을 계산하고 가장 가까운 정수로 반올림하세요.'),
    S('Seventeen out of twenty-five is sixty-eight percent.', '25 중 17은 68퍼센트예요.') ] },
  { id: 20, unit: 3, lines: [
    T('Find the counterargument in the text.', '글에서 반론을 찾아보세요.'),
    S('The counterargument is that a later start time would cost more money.', '반론은 등교 시간을 늦추면 비용이 더 든다는 거예요.') ] },
  { id: 21, unit: 3, lines: [
    T('Annotate the text with questions and comments.', '질문과 의견을 글에 메모하세요.'),
    S('I wrote “Why?” next to the second claim.', '두 번째 주장 옆에 “Why?”라고 적었어요.') ] },
  { id: 22, unit: 3, lines: [
    T('We’ll vote after we hear both sides.', '양쪽 의견을 다 들은 후 투표할 거예요.'),
    S('I’ll decide after I hear the last speaker.', '마지막 발표자의 말을 듣고 결정할게요.') ] },

  // Unit 4 · Output
  { id: 23, unit: 4, lines: [
    T('State your claim and give your strongest evidence.', '주장을 말하고 가장 강력한 근거를 제시하세요.'),
    S('Our school should recycle more, because we throw away a lot of paper every day.', '우리 학교는 재활용을 더 해야 해요. 매일 종이를 많이 버리기 때문이에요.') ] },
  { id: 24, unit: 4, lines: [
    T('What are the advantages and disadvantages of online learning?', '온라인 학습의 장점과 단점은 무엇인가요?'),
    S('One advantage is that it saves travel time. One disadvantage is that it’s harder to stay focused.', '장점은 이동 시간을 아낄 수 있다는 거예요. 단점은 집중하기가 더 어렵다는 거예요.') ] },
  { id: 25, unit: 4, lines: [
    T('How would you respond to someone who disagrees with you?', '내 의견에 반대하는 사람에게 어떻게 답하겠어요?'),
    S('I understand your point, but the evidence shows something different.', '무슨 말인지 이해하지만, 근거는 다른 것을 보여 줘요.') ] },
  { id: 26, unit: 4, lines: [
    T('Which option would you choose, and why?', '어떤 선택지를 고르겠어요? 이유는 무엇인가요?'),
    S('I’d choose solar panels because they are cleaner in the long run.', '장기적으로 더 깨끗하기 때문에 태양광 패널을 선택하겠어요.') ] },
  { id: 27, unit: 4, lines: [
    T('Explain supply and demand with an example.', '예를 들어 수요와 공급을 설명해 보세요.'),
    S('When many people want a new toy but there are only a few, the price goes up.', '많은 사람이 새 장난감을 원하는데 수량이 적으면 가격이 올라가요.') ] },
  { id: 28, unit: 4, lines: [
    T('Is this evidence strong enough? What else do we need?', '이 근거는 충분히 강력한가요? 무엇이 더 필요할까요?'),
    S('It’s not enough. We need data from more than one school.', '충분하지 않아요. 여러 학교의 자료가 필요해요.') ] },
  { id: 29, unit: 4, lines: [
    T('What would be the effects of this decision?', '이 결정은 어떤 결과를 가져올까요?'),
    S('In the short term it costs more, but in the long term it saves energy.', '단기적으로는 비용이 더 들지만, 장기적으로는 에너지를 아낄 수 있어요.') ] },
  { id: 30, unit: 4, lines: [
    T('How does the narrator’s point of view affect the story?', '서술자의 관점은 이야기에 어떤 영향을 주나요?'),
    S('The dog tells the story, so we see everything from his side.', '개가 이야기를 들려주기 때문에 모든 것을 개의 입장에서 보게 돼요.') ] },
  { id: 31, unit: 4, lines: [
    T('Summarize the debate. Which side was more convincing?', '토론을 요약해 보세요. 어느 쪽이 더 설득력 있었나요?'),
    S('Both sides made good points, but the “for” side used more evidence.', '양쪽 모두 좋은 점을 말했지만, 찬성 측이 근거를 더 많이 사용했어요.') ] },
  { id: 32, unit: 4, lines: [
    T('Propose a solution to a problem in our community.', '우리 지역 사회의 문제에 대한 해결책을 제안해 보세요.'),
    S('I propose adding more bike lanes to reduce traffic.', '교통량을 줄이기 위해 자전거 도로를 늘리자고 제안해요.') ] },

  // Unit 5 · Closure
  { id: 33, unit: 5, lines: [
    T('What’s the most important takeaway from today’s discussion?', '오늘 토론에서 얻은 가장 중요한 점은 무엇인가요?'),
    S('Good arguments need evidence, not just feelings.', '좋은 주장에는 감정만이 아니라 근거가 필요해요.') ] },
  { id: 34, unit: 5, lines: [
    T('Did anyone change their mind today? Why?', '오늘 생각이 바뀐 사람이 있나요? 왜요?'),
    S('I did. The data on energy use changed my mind.', '저요. 에너지 사용에 관한 자료를 보고 생각이 바뀌었어요.') ] },
  { id: 35, unit: 5, lines: [
    T('What would you like to research next?', '다음에는 무엇을 조사해 보고 싶나요?'),
    S('I’d like to research how other countries solve this problem.', '다른 나라들이 이 문제를 어떻게 해결하는지 조사해 보고 싶어요.') ] },
  { id: 36, unit: 5, lines: [
    T('For homework, write a one-page argument essay.', '숙제로 한 쪽 분량의 논설문을 쓰세요.'),
    S('Okay. I’ll include a counterargument too.', '네. 반론도 넣을게요.') ] },
  { id: 37, unit: 5, lines: [
    T('Excellent work, everyone. Keep asking great questions!', '모두 정말 잘했어요. 앞으로도 좋은 질문을 계속해 주세요!'),
    S('Thank you! See you next class.', '감사합니다! 다음 수업에 만나요.') ] },

  // Unit 6 · Zoom Classroom
  { id: 38, unit: 6, lines: [
    T('Your audio is cutting out. Please turn off your video for now.', '소리가 끊겨요. 잠시 비디오를 꺼 주세요.'),
    S('Okay. Can you hear me better now?', '네. 이제 더 잘 들리나요?') ] },
  { id: 39, unit: 6, lines: [
    T('Can you see my screen? Compare the two graphs.', '제 화면이 보이나요? 두 그래프를 비교해 보세요.'),
    S('Yes, I can see them. The left graph rises steadily, but the right one drops.', '네, 보여요. 왼쪽 그래프는 꾸준히 올라가지만 오른쪽은 떨어져요.') ] },
  { id: 40, unit: 6, lines: [
    T('Mute your microphone, please. You can unmute when it’s your turn to speak.', '마이크를 꺼 주세요. 말할 차례가 되면 다시 켜면 돼요.'),
    S('Okay, it’s muted. I’ll unmute when you call my name.', '네, 껐어요. 이름을 부르시면 켤게요.') ] },
  { id: 41, unit: 6, lines: [
    T('Please join breakout room four with your debate team.', '토론 팀과 함께 4번 소회의실에 들어가세요.'),
    S('I’m in room four with my team.', '우리 팀과 4번 방에 들어왔어요.') ] },
  { id: 42, unit: 6, lines: [
    T('Please post the link to your source in the chat.', '채팅에 자료 링크를 올려 주세요.'),
    S('I posted the link in the chat.', '채팅에 링크를 올렸어요.') ] },

  // Unit 7 · Student-initiated (the student speaks first)
  { id: 43, unit: 7, lines: [
    S('I don’t understand why that evidence supports the claim. Could you clarify?', '그 근거가 왜 주장을 뒷받침하는지 이해가 안 돼요. 명확히 설명해 주시겠어요?'),
    T('Sure. The data shows the problem is growing, so we need to act.', '물론이죠. 자료가 문제가 커지고 있음을 보여 주니까 행동이 필요하다는 거예요.') ] },
  { id: 44, unit: 7, lines: [
    S('Can you say that again, please? I want to answer your exact question.', '다시 말해 주실 수 있나요? 질문에 정확히 답하고 싶어요.'),
    T('Sure. Which solution costs less over time?', '물론이죠. 어떤 해결책이 장기적으로 비용이 덜 들까요?') ] },
  { id: 45, unit: 7, lines: [
    S('Can you speak more slowly, please? I want to write down your main points.', '좀 더 천천히 말해 주실 수 있나요? 요점을 받아 적고 싶어요.'),
    T('Of course. There are three points. Here’s the first one.', '물론이죠. 요점은 세 가지예요. 첫 번째는 이거예요.') ] },
  { id: 46, unit: 7, lines: [
    S('Can you help me, please? My argument doesn’t sound convincing.', '도와주실 수 있나요? 제 주장이 설득력 있게 들리지 않아요.'),
    T('Sure. Add a statistic and answer one counterargument.', '물론이죠. 통계를 하나 넣고 반론 하나에 답해 보세요.') ] },
  { id: 47, unit: 7, lines: [
    S('I have a question. Is it fair to compare these two countries?', '질문이 있어요. 이 두 나라를 비교하는 게 공정한가요?'),
    T('Good question. Let’s first check if their populations are similar.', '좋은 질문이에요. 먼저 인구가 비슷한지 확인해 봐요.') ] },
  { id: 48, unit: 7, lines: [
    S('Could you clarify the difference between a claim and a reason?', '주장과 이유의 차이를 명확히 설명해 주시겠어요?'),
    T('A claim is what you believe. A reason explains why you believe it.', '주장은 내가 믿는 것이고, 이유는 그렇게 믿는 까닭을 설명해요.') ] },
  { id: 49, unit: 7, lines: [
    S('I’d like to respectfully disagree with that point.', '그 점에 대해 정중하게 반대 의견을 말하고 싶어요.'),
    T('Please do. Explain your evidence.', '그렇게 하세요. 근거를 설명해 보세요.') ] },
  { id: 50, unit: 7, lines: [
    S('Can I change my answer after hearing the others?', '다른 사람들의 의견을 듣고 답을 바꿔도 될까요?'),
    T('Absolutely. Good thinkers change their minds when the evidence is strong.', '물론이죠. 생각이 깊은 사람은 근거가 확실하면 생각을 바꿔요.') ] },
];

// 10-day plan from the workbook: 5 sets per day, in order.
export const SETS_PER_DAY = 5;

// Add convenience fields to every workbook entry:
//   teacher / student → the line spoken by each role
//   day               → which day of the 10-day plan it belongs to
//   illustration      → the workbook picture for this expression (served from public/)
export const EXPRESSIONS = WORKBOOK.map((x) => ({
  ...x,
  teacher: x.lines.find((l) => l.role === 'T'),
  student: x.lines.find((l) => l.role === 'S'),
  day: Math.ceil(x.id / SETS_PER_DAY),
  illustration: `${import.meta.env.BASE_URL}assets/illustrations/${String(x.id).padStart(2, '0')}.png`,
}));

export const TOTAL_DAYS = EXPRESSIONS.length / SETS_PER_DAY;

export function expressionsForDay(day) {
  const start = (day - 1) * SETS_PER_DAY;
  return EXPRESSIONS.slice(start, start + SETS_PER_DAY);
}
