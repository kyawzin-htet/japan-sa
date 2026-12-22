import { speak, useSoundOn } from '@/shared/lib/speech.js'
import SpeakIcon from '@/shared/components/icons/SpeakIcon.jsx'
import Stamp from './Stamp.jsx'
import { useT } from '@/shared/i18n'

// The practice square: row and level tag, optional sound button, and the seal.
export default function Sheet({ item, level, stamped, sound = true, children }) {
  const t = useT()
  // With sound off for the app, the card has no play button.
  const soundOn = useSoundOn()
  return (
    <div className="sheet">
      <span className="tag">
        {t('tag', item.label ? t(item.label) : item.title || item.row, level)}
      </span>
      {sound && soundOn && (
        <button className="btn ico say" aria-label={t('playSound')} onClick={() => speak(item.k)}>
          <SpeakIcon />
        </button>
      )}
      {children}
      <Stamp on={stamped} />
    </div>
  )
}

export function EmptySheet() {
  const t = useT()
  return (
    <div className="sheet">
      <div className="empty">
        {t('noRows')}
        <br />
        {t('noRowsHint')}
      </div>
    </div>
  )
}
