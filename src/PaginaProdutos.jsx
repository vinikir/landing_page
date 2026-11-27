import ProdutosDisponiveis from './ProdutosDisponiveis'
import { contato } from './contato'

export default function PaginaProdutos() {
  return (
    <div className="page-shell" id="top">
      <header className="hero hero-compacto">
        <div className="topbar">
          <a className="brand-lockup" href="/" aria-label="G&M Moto Peças - página inicial">
            <img className="brand-logo" src="/img/logoGem.png" alt="Logo da G&M Moto Peças" />
            <div className="brand-copy">
              <p className="brand">G&amp;M Moto Peças</p>
              <span>Peças e acessórios online</span>
            </div>
          </a>
          <nav>
            <a href="/">Início</a>
            <a href={contato.whatsappLink} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
          </nav>
        </div>
      </header>

      <main>
        <ProdutosDisponiveis whatsappDigitos={contato.whatsappDigitos} />
      </main>
    </div>
  )
}
