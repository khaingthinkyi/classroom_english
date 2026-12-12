export const C = {
  navy: '#303C83', teal: '#20B6D0', tealTint: '#E3F6F9', tealDark: '#0E6E80',
  orange: '#F28A69', orangeTint: '#FDEEE8', orangeDark: '#B4502F',
  text: '#24324A', muted: '#5B6B82', line: '#E2ECF2', white: '#FFFFFF', star: '#F2B124', grey: '#DCE4EA',
};

export const ROLE = {
  T: { label: '선생님 · Teacher', short: '선생님', accent: C.navy, tint: '#ECEEF8', border: '#C9CEEA' },
  S: { label: '학생 · Student', short: '학생', accent: C.orangeDark, tint: C.orangeTint, border: '#F6C7B5' },
};

export const STAGES = [
  { id: 'learn', label: '표현 익히기' },
  { id: 'roleplay', label: '역할 놀이' },
  { id: 'quiz', label: '퀴즈' },
];
