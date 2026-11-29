import { asset } from "../lib/asset";
import { useI18n } from "../i18n/I18n";

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="footer">
      <div className="wrap">
        <span className="footer__brand">
          <img src={asset("/logo-mark.svg")} alt="" />
          <span>© 2026 Gymward</span>
        </span>
        <a href={`mailto:${t.footer.contact}`}>{t.footer.contact}</a>
      </div>
    </footer>
  );
}
