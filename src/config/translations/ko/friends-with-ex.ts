import type { FriendsWithExQuizText } from '../../quizzes/friends-with-ex';

export default {
  title: '그 사람과 친구가 될 수 있을까요? 무료 퀴즈',
  description:
    '이별한 뒤에도 친구로 지낼지 고민 중인가요? 짧은 퀴즈로 정말 준비가 됐는지, 아니면 그저 그리운 건지 확인해 보세요.',
  schemaDescription: '헤어진 사람과 친구가 될 준비가 됐는지, 아직 그 관계에 마음이 남아 있는지 살펴보는 네 문항 퀴즈예요.',
  faqItems: [
    {
      question: '헤어진 사람과 친구가 될 수 있나요?',
      answer:
        '그럴 때도 있지만, 연애 감정이 옅어진 뒤에만 가능해요. 연락만 와도 심장이 뛰거나, 다시 만날 수 있다는 기대가 생기거나, 이별 때문에 화가 난다면 친구 관계는 회복을 돕기보다 아픔을 길어지게 하는 경우가 많아요.',
    },
    {
      question: '친구가 될 준비가 됐는지 어떻게 알 수 있나요?',
      answer:
        '그 사람이 다른 사람을 만난다는 말을 들어도 크게 흔들리지 않고, 사과를 기다리지 않고, 친구로 지내다 다시 만나게 되기를 몰래 바라지 않는다면 준비가 됐을 가능성이 높아요.',
    },
    {
      question: '이별 후에 친구로 남는 게 왜 이렇게 어려울까요?',
      answer:
        '이별했다고 애착이 하룻밤 사이에 꺼지지는 않아요. 몸과 마음은 여전히 그 사람을 위로와 안정의 대상으로 느낄 수 있어요. 그 끈이 느슨해지기 전에 친구로 연락하면 불안, 되풀이되는 생각, 헛된 기대 속에 머물 수 있어요.',
    },
  ],
  progress: { ariaLabel: '퀴즈 진행 상황', stepLabel: (n) => `질문 ${n}` },
  landing: {
    heading: '정말 친구가 될 준비가 됐나요, 아니면 그저 그리운 걸까요?',
    illustrationAlt: '겹쳐진 하트 윤곽 두 개',
    copy: '누군가가 그리워도 친구가 될 준비는 아직일 수 있어요.',
    followCopy: '질문 4개에 솔직하게 답하고 지금 어디쯤인지 살펴보세요.',
    startButton: '퀴즈 시작하기',
  },
  questions: [
    '지금 휴대폰 화면에 그 사람 이름이 뜬다면, 바로 심장이 뛰거나 가슴이 철렁할까요?',
    '마음 깊은 곳에서는, 곁에 남아 있으면 언젠가 그 사람이 다시 돌아오고 싶어 할 거라고 조금은 바라나요?',
    '내일 그 사람이 새로운 사람과 행복하게 만나고 있다고 말한다면, 몸이나 마음이 아플까요?',
    '끝난 방식에 아직 화가 나거나, 몰래 사과를 기다리고 있나요?',
  ],
  questionOf: (current, total) => `${total}개 중 ${current}번째 질문`,
  answers: { groupLabel: (n) => `${n}번 질문에 답하기`, yes: '예', no: '아니요' },
  results: {
    notReady: {
      imageAlt: '갈색 담요 위에 화면을 아래로 하고 놓인 스마트폰을 위에서 본 모습',
      heading: '아직은 친구가 될 때가 아니에요.',
      paragraphs: [
        '아직 마음이 남아 있고, 그건 아주 자연스러운 일이에요. 잘못하고 있는 게 아니에요.',
        '지금 원하는 건 아마 우정이 아닐 거예요. 예전의 가까움일 거예요. 아픈 채로 친구로 지내면 상처가 계속 벌어진 채로 남기 쉬워요.',
        '거리를 두는 건 그 사람을 포기하는 게 아니에요. 나에게 회복할 자리를 내주는 거예요.',
      ],
    },
    ready: {
      imageAlt: '햇살이 비치는 초록색 벽에 활짝 열린 나무 창문',
      heading: '어쩌면 정말 준비가 됐을지도 몰라요.',
      paragraphs: [
        '이 관계의 연애 감정은 지나온 것 같아요.',
        '사과를 기다리지도, 다시 만나기를 바라지도 않고, 그 사람의 앞날을 생각할 때마다 마음을 졸이지도 않네요.',
        '친구로서 연락하고 싶다면, 지금은 그럴 만큼 마음이 안정됐을 거예요. 선만 분명히 지켜 주세요.',
      ],
    },
  },
  cta: {
    heading: '“그냥 친구로”라는 생각이 아직 머릿속을 맴도나요?',
    copy: 'Breakup Reset은 연락 끊기를 기록하고, 내 마음을 살피고, 나만 보는 일기를 쓰도록 도와요. 무료예요.',
    button: 'Breakup Reset 무료로 받기',
  },
  announce: {
    start: (total) => `${total}개 중 1번째 질문`,
    question: (n, total) => `${total}개 중 ${n}번째 질문`,
    notReady: '결과: 아직은 친구가 될 때가 아니에요.',
    ready: '결과: 어쩌면 친구가 될 준비가 됐을지도 몰라요.',
  },
  related: {
    heading: '다른 퀴즈 해 보기',
    items: [
      { href: '/breakup-reset/blog/ko/should-i-do-no-contact-quiz/', title: '연락을 끊어야 할까요? 무료 퀴즈' },
      { href: '/breakup-reset/blog/ko/ready-to-date-again-quiz/', title: '다시 연애할 준비가 됐을까요? 무료 퀴즈' },
    ],
    footerLabel: 'Breakup Reset 무료로 받기',
  },
} satisfies FriendsWithExQuizText;
