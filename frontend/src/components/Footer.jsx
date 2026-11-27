export function Footer() {
  return (
    <footer className="footer" id="about">
      <div className="container footer__inner">
        <p>
          <strong>Deploy Index</strong> — a MERN blog for CSE 3395, Assignment 4. React and
          Express in Docker containers, MongoDB Atlas behind them, deployed from GitHub Actions.
        </p>
        <nav className="footer__links" aria-label="Footer">
          <a href="https://github.com/dikhyantsatpathy-ui" rel="noreferrer">
            GitHub
          </a>
          <a href="https://hub.docker.com/u/koropanda72" rel="noreferrer">
            Docker Hub
          </a>
        </nav>
      </div>
    </footer>
  )
}
