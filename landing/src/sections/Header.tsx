export function Header() {
  return (
    <header className="header">
      <div className="wrap">
        <a className="header__brand" href="#topo" aria-label="Gymward">
          <img src="/logo-wordmark.svg" alt="Gymward" />
        </a>
        <nav className="header__nav" aria-label="Principal">
          <a href="#recursos">Recursos</a>
          <a href="#social">Social</a>
          <a href="#lista">Lista de espera</a>
        </nav>
        <a className="pill" href="#lista">Entrar na lista</a>
      </div>
    </header>
  );
}
