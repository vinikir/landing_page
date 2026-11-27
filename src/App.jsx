import ProdutosDisponiveis from './ProdutosDisponiveis'

const highlights = [
  { value: '2500+', label: 'peças em estoque' },
  { value: '100% online', label: 'pedido pelo WhatsApp ou Instagram' },
  { value: '24h', label: 'retorno para orçamento' },
]

const services = [
  {
    title: 'Peças de reposição',
    text: 'Freio, transmissão, suspensão, elétrica e itens de acabamento das principais marcas.',
  },
  {
    title: 'Pneus e lubrificantes',
    text: 'Pneus, câmaras, óleos e itens de manutenção para o dia a dia da sua moto.',
  },
  {
    title: 'Acessórios e equipamentos',
    text: 'Viseiras, capas de chuva, retrovisores, antenas e acessórios para piloto e moto.',
  },
]

const advantages = [
  'Loja online em Carapicuíba, SP',
  'Ajuda para achar a peça certa pelo modelo da moto',
  'Peças originais e linhas paralelas selecionadas',
  'Orçamento rápido no WhatsApp',
]

// Dados de contato: trocar pelos reais (WhatsApp só com dígitos, com DDI 55).
const contato = {
  whatsapp: '(11) 96564-0477',
  whatsappDigitos: '5511965640477',
  endereco: 'Carapicuíba, São Paulo',
  instagram: 'gempecasonline',
}
contato.whatsappLink = `https://wa.me/${contato.whatsappDigitos}?text=${encodeURIComponent('Olá! Quero um orçamento.')}`
contato.instagramLink = `https://instagram.com/${contato.instagram}`

export default function App() {
  return (
    <div className="page-shell" id="top">
      <header className="hero">
        <div className="topbar">
          <a className="brand-lockup" href="#top" aria-label="G&M Moto Peças">
            <img className="brand-logo" src="/img/logoGem.png" alt="Logo da G&M Moto Peças" />
            <div className="brand-copy">
              <p className="brand">G&amp;M Moto Peças</p>
              <span>Peças e acessórios online</span>
            </div>
          </a>
          <nav>
            <a href="#servicos">Produtos</a>
            <a href="#estoque">Em estoque</a>
            <a href="#diferenciais">Diferenciais</a>
            <a href="#contato">Contato</a>
          </nav>
        </div>

        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Loja online de peças para moto</p>
            <h1>A peça certa para sua moto, sem sair de casa.</h1>
            <p className="intro">
              Peças de reposição, pneus, lubrificantes e acessórios. Fale com a gente
              no WhatsApp, informe o modelo da moto e receba o orçamento.
            </p>

            <div className="hero-actions">
              <a className="primary-btn" href="#contato">
                Pedir orçamento
              </a>
              <a className="secondary-btn" href="#servicos">
                Ver produtos
              </a>
            </div>
          </div>

          <aside className="hero-card">
            <span className="card-tag">Vendas online</span>
            <h2>Atendimento rápido pelo WhatsApp e Instagram.</h2>
            <ul>
              <li>Orçamento pelo modelo da moto</li>
              <li>Peças para reposição imediata</li>
              <li>Atendimento direto com a loja</li>
            </ul>
          </aside>
        </div>
      </header>

      <main>
        <section className="stats-section">
          {highlights.map((item) => (
            <article key={item.label} className="stat-card">
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </article>
          ))}
        </section>

        <section id="servicos" className="content-section">
          <div className="section-heading">
            <p className="eyebrow">O que vendemos</p>
            <h2>Peças e acessórios para street, trail e utilitárias.</h2>
          </div>

          <div className="service-grid">
            {services.map((service) => (
              <article key={service.title} className="service-card">
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </article>
            ))}
          </div>
        </section>

        <ProdutosDisponiveis whatsappDigitos={contato.whatsappDigitos} />

        <section id="diferenciais" className="content-section contrast-section">
          <div className="section-heading">
            <p className="eyebrow">Por que comprar com a G&amp;M</p>
            <h2>Compra simples, do orçamento até a peça na mão.</h2>
          </div>

          <div className="advantages-grid">
            {advantages.map((item) => (
              <div key={item} className="advantage-item">
                <span />
                <p>{item}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="contato" className="content-section cta-section">
          <div>
            <p className="eyebrow">Fale com a gente</p>
            <h2>Mande o modelo da sua moto e a peça que precisa. A gente responde com o orçamento.</h2>
          </div>

          <div className="contact-card">
            <a className="primary-btn" href={contato.whatsappLink} target="_blank" rel="noreferrer">
              Chamar no WhatsApp
            </a>
            <a className="contact-link" href={contato.whatsappLink} target="_blank" rel="noreferrer">
              <small>WhatsApp</small>
              {contato.whatsapp}
            </a>
            <div className="contact-link contact-info">
              <small>Localização</small>
              {contato.endereco}
              <span className="contact-note">Vendas somente online</span>
            </div>
            <a className="contact-link" href={contato.instagramLink} target="_blank" rel="noreferrer">
              <small>Instagram</small>
              @{contato.instagram}
            </a>
          </div>
        </section>
      </main>
    </div>
  )
}
