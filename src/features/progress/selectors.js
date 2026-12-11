export const scriptOf = (st) => st.script || 'hira'

// Mastery level 0–5 for one kana.
export const level = (st, j) => st.s[j]?.b || 0
