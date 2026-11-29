import { asset } from "../lib/asset";
export function Header() {
  return (
    <header className="header">
      <div className="wrap">
        <a className="header__brand" href="#topo" aria-label="Gymward, início">
          <img src={asset("/logo-wordmark.svg")} alt="Gymward" />
        </a>
        <nav className="header__nav" aria-label="Seções">
          <a className="nav-link" href="#como">
            Como funciona
          </a>
          <a className="nav-link" href="#recursos">
            Recursos
          </a>
          <a className="nav-link" href="#social">
            Ranking
          </a>
          <a className="nav-link" href="#lista">
            Lista de espera
          </a>
        </nav>
        <a className="pill press" href="#lista">
          Entrar na lista
        </a>
      </div>
    </header>
  );
}
