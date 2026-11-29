import { asset } from "../lib/asset";
export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <span className="footer__brand">
          <img src={asset("/logo-mark.svg")} alt="" />
          <span>© 2026 Gymward</span>
        </span>
        <a href="mailto:contato@gymward.app">contato@gymward.app</a>
      </div>
    </footer>
  );
}
