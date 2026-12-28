// Counting floors (かいすう): 1–10 and 20. Same row format as the lesson sets (see lessonRows.js).
import { L, lessonRows } from './lessonRows.js'

const RAW = [
  L('fl-1', 'floors', 'flR1', [
    ['いっかい', 'ikkai', '1st floor', '၁ ထပ်', { kanji: '一階' }],
    ['にかい', 'nikai', '2nd floor', '၂ ထပ်', { kanji: '二階' }],
    ['さんがい', 'sangai', '3rd floor', '၃ ထပ်', { kanji: '三階' }],
    ['よんかい', 'yonkai', '4th floor', '၄ ထပ်', { kanji: '四階' }],
    ['ごかい', 'gokai', '5th floor', '၅ ထပ်', { kanji: '五階' }],
  ], true),
  L('fl-2', 'floors', 'flR2', [
    ['ろっかい', 'rokkai', '6th floor', '၆ ထပ်', { kanji: '六階' }],
    ['ななかい', 'nanakai', '7th floor', '၇ ထပ်', { kanji: '七階', alt: ['nanakai'] }],
    ['はっかい', 'hakkai', '8th floor', '၈ ထပ်', { kanji: '八階' }],
    ['きゅうかい', 'kyuukai', '9th floor', '၉ ထပ်', { kanji: '九階' }],
    ['じゅっかい', 'jukkai', '10th floor', '၁၀ ထပ်', { kanji: '十階' }],
  ]),
  L('fl-3', 'floors', 'flR3', [
    ['にじゅっかい', 'nijukkai', '20th floor', '၂၀ ထပ်', { kanji: '二十階' }],
  ]),
]

export const FLOOR_ROWS = lessonRows('floors', RAW)

export const FLOOR_GROUPS = [{ key: 'floors', cols: 0 }]
