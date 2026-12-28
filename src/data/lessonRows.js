// Shared builder for the Minna no Nihongo vocabulary sets (lesson 3, lesson 4, ...).
// A row: { key, group, label (i18n key), start (on for new learners), entries }.
// An entry: [kana, romaji, English, Burmese, extra?]; extra may hold
// kanji (the usual written form), alt (other accepted romaji), en / my (a note in each language).
export const L = (key, group, label, entries) => ({ key, group, label, start: false, entries })

// Turns raw rows into the cell shape the practice deck expects, tagged with their script.
export const lessonRows = (script, raw) =>
  raw.map(({ key, group, label, start, entries }) => ({
    key,
    group,
    label,
    start,
    cells: entries.map(([j, r, en, my, x = {}]) => ({
      j,
      // k: spoken aloud (without the 〜 placeholder)
      k: j.replace(/[〜？]/g, ''),
      a: j,
      r,
      alt: x.alt || [],
      en,
      my,
      kanji: x.kanji,
      noteEn: x.en,
      noteMy: x.my,
      row: key,
      label,
      group,
      script,
    })),
  }))
