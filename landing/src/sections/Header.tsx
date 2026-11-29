import { asset } from "../lib/asset";
import { useI18n } from "../i18n/I18n";
import { LangSwitch } from "../components/LangSwitch";

export function Header() {
  const { t } = useI18n();
  return (
    <header className="header">
      <div className="wrap">
        <a className="header__brand" href="#topo" aria-label={t.header.home}>
          <img src={asset("/logo-wordmark.svg")} alt="Gymward" />
        </a>
        <nav className="header__nav" aria-label={t.header.nav}>
          <a className="nav-link" href="#como">
            {t.header.how}
          </a>
          <a className="nav-link" href="#recursos">
            {t.header.features}
          </a>
          <a className="nav-link" href="#social">
            {t.header.ranking}
          </a>
          <a className="nav-link" href="#lista">
            {t.header.waitlist}
          </a>
        </nav>
        <div className="header__actions">
          <LangSwitch />
          <a className="pill press" href="#lista">
            {t.header.cta}
          </a>
        </div>
      </div>
    </header>
  );
}
