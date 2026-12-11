// Reads Japanese text aloud with the browser's speech synthesis, if available.
export function speak(text) {
  try {
    const u = new SpeechSynthesisUtterance(text)
    u.lang = 'ja-JP'
    u.rate = 0.8
    speechSynthesis.cancel()
    speechSynthesis.speak(u)
  } catch {
    /* speech not available */
  }
}
