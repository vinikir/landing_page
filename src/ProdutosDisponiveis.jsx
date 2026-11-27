import { useEffect, useMemo, useState } from 'react'

const API_URL = import.meta.env.VITE_API_URL
const TOKEN = import.meta.env.VITE_LANDPAGE_TOKEN
const POR_PAGINA = 24

const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

const normalizar = (texto) =>
  String(texto || '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()

export default function ProdutosDisponiveis({ whatsappDigitos }) {
  const [produtos, setProdutos] = useState([])
  const [estado, setEstado] = useState('carregando')
  const [busca, setBusca] = useState('')
  const [limite, setLimite] = useState(POR_PAGINA)

  useEffect(() => {
    const controle = new AbortController()
    fetch(`${API_URL}/publico/produtos`, {
      headers: { 'X-Landpage-Token': TOKEN },
      signal: controle.signal,
    })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((dados) => {
        setProdutos(Array.isArray(dados?.valor) ? dados.valor : [])
        setEstado('pronto')
      })
      .catch((e) => {
        if (e.name !== 'AbortError') setEstado('erro')
      })
    return () => controle.abort()
  }, [])

  const filtrados = useMemo(() => {
    const termos = normalizar(busca).split(/\s+/).filter(Boolean)
    if (!termos.length) return produtos
    return produtos.filter((p) => {
      const alvo = normalizar(`${p.nome} ${p.marca}`)
      return termos.every((t) => alvo.includes(t))
    })
  }, [produtos, busca])

  const linkPedido = (produto) =>
    `https://wa.me/${whatsappDigitos}?text=${encodeURIComponent(
      `Olá! Tenho interesse em: ${produto.nome} (${moeda.format(produto.valorVenda)}). Ainda está disponível?`,
    )}`

  return (
    <section id="estoque" className="content-section estoque-pagina">
      <div className="section-heading">
        <p className="eyebrow">Em estoque</p>
        <h1>Produtos disponíveis agora.</h1>
      </div>

      <p className="aviso-estoque">
        Quantidades e valores podem sofrer alteração sem aviso prévio. Confirme disponibilidade e preço
        pelo WhatsApp antes de fechar o pedido.
      </p>

      <input
        className="busca-produtos"
        type="text"
        placeholder="Buscar peça, modelo ou marca (ex.: cabo titan 150)"
        value={busca}
        onChange={(e) => {
          setBusca(e.target.value)
          setLimite(POR_PAGINA)
        }}
        aria-label="Buscar produtos"
      />

      {estado === 'carregando' && <p className="estado-produtos">Carregando produtos…</p>}
      {estado === 'erro' && (
        <p className="estado-produtos">
          Não foi possível carregar a lista agora. Chame no WhatsApp que a gente consulta para você.
        </p>
      )}
      {estado === 'pronto' && filtrados.length === 0 && (
        <p className="estado-produtos">Nenhum produto encontrado. Chame no WhatsApp que a gente procura para você.</p>
      )}

      <div className="produtos-grid">
        {filtrados.slice(0, limite).map((produto) => (
          <article key={produto._id} className="produto-card">
            <div className="produto-img">
              {produto.img ? (
                <img
                  src={produto.img}
                  alt={produto.nome}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.onerror = null
                    e.currentTarget.src = '/img/logoGem.png'
                    e.currentTarget.className = 'produto-img-padrao'
                    e.currentTarget.alt = ''
                  }}
                />
              ) : (
                <img src="/img/logoGem.png" alt="" className="produto-img-padrao" />
              )}
            </div>
            <div className="produto-info">
              <h3>{produto.nome}</h3>
              {produto.marca && <span className="produto-marca">{produto.marca}</span>}
              <strong>{moeda.format(produto.valorVenda)}</strong>
              <a className="secondary-btn produto-btn" href={linkPedido(produto)} target="_blank" rel="noreferrer">
                Pedir no WhatsApp
              </a>
            </div>
          </article>
        ))}
      </div>

      {filtrados.length > limite && (
        <button type="button" className="secondary-btn ver-mais" onClick={() => setLimite((l) => l + POR_PAGINA)}>
          Ver mais ({filtrados.length - limite})
        </button>
      )}
    </section>
  )
}
