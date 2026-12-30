import type { LandingText } from '../../breakup-landing';

export default {
  title: '홈',
  description: '똑같은 이별은 없어요. 나를 이해해 주는 도움을 받아 보세요.',
  heroHeading: '잘 찾아왔어요.',
  heroSubtitle: '똑같은 이별은 없어요. 나를 이해해 주는 도움을 받아 보세요.',
  androidCta: 'Android',
  iosCta: 'iOS',
  carouselLabel: 'Breakup Reset 앱 화면',
  prevScreen: '이전 화면',
  nextScreen: '다음 화면',
  chooseScreen: '화면 고르기',
  showScreen: (n) => `${n}번 화면 보기`,
  statsLabel: '앱 한눈에 보기',
  stats: [
    { value: '3', label: '하루 챌린지' },
    { value: '4', label: '회복 경로' },
    { value: '100%', label: '내 속도대로' },
  ],
  quizzesHeading: '무료 퀴즈',
  quizzesIntro: '다음에 뭘 해야 할지 모르겠다면, 먼저 몇 가지 질문에 답해 보세요.',
  quizEyebrow: '무료 퀴즈',
  takeQuiz: '퀴즈 풀기 →',
  articlesHeading: '읽을거리',
  faqHeading: '자주 묻는 질문',
  faqItems: [
    {
      question: '이별을 극복하는 데 얼마나 걸리나요?',
      answer: '정해진 기간은 없어요. 유난히 힘든 날이 있고, 그건 자연스러운 일이에요.',
    },
    {
      question: 'Breakup Reset은 심리 치료 앱인가요?',
      answer: '아니요. 마음을 스스로 돌보는 것을 돕는 도구이고, 임상 치료나 심리 치료가 아니에요.',
    },
    {
      question: 'Breakup Reset은 무료인가요?',
      answer: '네. 모든 기능이 무료예요. 원하면 후원으로 앱을 응원할 수 있어요.',
    },
  ],
  heroSlideAlts: [
    'Breakup Reset 시작 화면: 그 사람에 대한 마음 살펴보기',
    'Breakup Reset 앱 화면 미리 보기 2',
    'Breakup Reset 앱 화면 미리 보기 3',
    'Breakup Reset 앱 화면 미리 보기 4',
    'Breakup Reset 앱 화면 미리 보기 5',
  ],
  quizzes: [
    {
      title: '그 사람과 친구가 될 수 있을까요?',
      description: '예, 아니요로 답하는 질문 네 개. 아직 마음이 남아 있는지, 정말 친구가 될 수 있는지 살펴보세요.',
      imageAlt: '겹쳐진 하트 윤곽 두 개',
    },
    {
      title: '연락을 끊어야 할까요?',
      description: '아이, 반려동물, 집 계약이 얽혀 있어도 괜찮아요. 깔끔하게 헤어진 경우만 위한 퀴즈가 아니에요.',
      imageAlt: '구불구불한 길 옆의 차단기',
    },
    {
      title: '다시 연애할 준비가 됐을까요?',
      description: '기간 공식은 없어요. 새로운 사람을 원하는지, 그리움에서 벗어나고 싶은 건지 확인해 보세요.',
      imageAlt: '줄기에 핀 꽃 한 송이의 윤곽',
    },
  ],
} satisfies LandingText;
