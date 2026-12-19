import { SCRIPTS } from '@/data'
import { Stats } from '@/features/stats'
import SegmentedControl from '@/shared/components/SegmentedControl.jsx'
import SpeakIcon from '@/shared/components/icons/SpeakIcon.jsx'
import { setSoundOn, useSoundOn } from '@/shared/lib/speech.js'
import { LANGS, useLang, useT } from '@/shared/i18n'

const LANG_OPTIONS = LANGS.map((l) => ({ ...l, lang: l.key }))

export default function Header({ st, script, onScript }) {
  const t = useT()
  const { lang, setLang } = useLang()
  const soundOn = useSoundOn()
  const scriptOptions = SCRIPTS.map((s) => ({
    key: s.key,
    content: (
      <>
        <span className="kana">{s.name}</span>
        {t(s.key)}
      </>
    ),
  }))

  return (
    <>
      <div className="top">
        <p className="brand">
          <span className="seal" aria-hidden="true">字</span>
          Japan Sa <span lang="my">ဂျပန်စာ</span>
        </p>
        <div className="tools">
          <button
            className="btn ico sound"
            aria-pressed={soundOn}
            aria-label={t('soundToggle')}
            title={soundOn ? t('soundOn') : t('soundOff')}
            onClick={() => setSoundOn(!soundOn)}
          >
            <SpeakIcon off={!soundOn} />
          </button>
          <SegmentedControl className="lang" label={t('language')} options={LANG_OPTIONS} value={lang} onChange={setLang} />
        </div>
      </div>
      <header>
        <div>
          <SegmentedControl className="script" label={t('script')} options={scriptOptions} value={script.key} onChange={onScript} />
          <h1>
            <span className="kana">{script.name}</span>
            {t('practiceTitle', t(script.key))}
          </h1>
          <p>{t('intro')}</p>
        </div>
        <Stats st={st} />
      </header>
    </>
  )
}
