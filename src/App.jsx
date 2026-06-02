import { useState, useEffect } from 'react'
import logo from './img/logo.png'
import './App.css'
// Para usar imagem no hero: import nomeVar from './img/NOME_DO_ARQUIVO.ext'
// e adicione style={{ backgroundImage: `url(${nomeVar})` }} na section#apresentacao

// ── Chaves de persistência ──────────────────────────────────────────────────

const BANNERS_KEY  = 'espacodosalgado_banners'
const PRODUTOS_KEY = 'espacodosalgado_produtos'
const COMBOS_KEY   = 'espacodosalgado_combos'
const CONTEUDO_KEY = 'espacodosalgado_conteudo'

// ── Conteúdo padrão (editável pelo admin) ──────────────────────────────────

const defaultConteudo = {
  heroTitulo: 'Espaço do Salgado',
  heroSub: 'Salgados fresquinhos, feitos com amor todos os dias para a sua festa ou balcão!',
  heroDesc: 'Especialistas em salgados fritos e assados em Bauru. Trabalhamos com encomendas para festas, eventos corporativos e delivery diário. Ingredientes selecionados e preparo artesanal garantem o sabor que você merece.',
  endereco: 'Rua Coronel Antônio de Avila Rebouças, 710',
  enderecoCompl: 'Parque Residencial Jardim Araruna, Bauru — SP',
  horarioSemana: 'Segunda a Sexta: 08:00 às 18:00',
  horarioSabado: 'Sábado: 08:00 às 13:00',
  telefone: '(14) 99647-8787',
  whatsappContato: '5514996478787',
  whatsappForm: '5514996478787',
  instagram: '@espaco.do.salgado',
  instagramUrl: 'https://www.instagram.com/espaco.do.salgado/',
  footerNome: 'Espaço do Salgado',
  footerEndereco: 'Rua Coronel Antônio de Avila Rebouças, 710 — Jardim Araruna, Bauru - SP',
  footerCopy: '© 2025 Espaço do Salgado. Todos os direitos reservados.',
  especialidades: [
    { titulo: 'Salgados de Festa (Fritos)',   desc: 'Crocantes por fora e suculentos por dentro. Ideais para aniversários, casamentos e confraternizações.', itens: ['Coxinha de Frango', 'Bolinho de Queijo', 'Kibe Tradicional', 'Risoles de Presunto e Queijo'] },
    { titulo: 'Salgados de Balcão (Assados)', desc: 'Tamanho grande, perfeitos para lanchonetes, padarias ou para aquele lanche rápido do dia a dia.',       itens: ['Enroladinho de Presunto e Queijo', 'Esfiha de Carne / Frango', 'Coxinha de Balcão', 'Hamburgão Assado'] },
    { titulo: 'Mini Churros',                 desc: 'Crocantes por fora e recheados por dentro. Complemento perfeito para qualquer festa.',                    itens: ['Doce de Leite', 'Chocolate', 'Nutella', 'Morango'] },
  ],
}

function loadBanners()  { try { return JSON.parse(localStorage.getItem(BANNERS_KEY))  || [] } catch { return [] } }
function loadProdutos() { try { return JSON.parse(localStorage.getItem(PRODUTOS_KEY)) || [] } catch { return [] } }
function loadCombos()   { try { return JSON.parse(localStorage.getItem(COMBOS_KEY))   || [] } catch { return [] } }
function loadConteudo() {
  try { return { ...defaultConteudo, ...JSON.parse(localStorage.getItem(CONTEUDO_KEY)) } }
  catch { return { ...defaultConteudo } }
}

// ── Ícones utilitários ──────────────────────────────────────────────────────

function IconWhatsApp() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="wa-icon" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}
function IconPin() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="info-icone-svg" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
}
function IconClock() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="info-icone-svg" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
}
function IconPhone() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="info-icone-svg" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.9a16 16 0 0 0 6.13 6.13l.95-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
}
function IconInstagram() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="info-icone-svg" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
}
function IconFrito() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="servico-icone-svg" aria-hidden="true"><path d="M12 2C12 2 5 8 5 13a7 7 0 0 0 14 0C19 8 12 2 12 2z"/><path d="M9 13c0-1.66 1.34-3 3-3s3 1.34 3 3"/></svg>
}
function IconAssado() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="servico-icone-svg" aria-hidden="true"><path d="M3 11l19-9-9 19-2-8-8-2z"/></svg>
}
function IconFesta() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="servico-icone-svg" aria-hidden="true"><path d="M20 12V22H4V12"/><path d="M22 7H2v5h20V7z"/><path d="M12 22V7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>
}
function IconDelivery() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="servico-icone-svg" aria-hidden="true"><path d="M5 17H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v3"/><rect x="9" y="11" width="14" height="10" rx="2"/><circle cx="12" cy="21" r="1"/><circle cx="20" cy="21" r="1"/></svg>
}
function IconEncomenda() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="servico-icone-svg" aria-hidden="true"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
}
function IconEvento() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="servico-icone-svg" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
}

// ── Carrossel de Promoções ──────────────────────────────────────────────────

function PromoCarousel({ banners, current, onDotClick }) {
  return (
    <div className="promo-section">
      {banners.map((b, i) => (
        <div key={b.id} className={`promo-banner${i === current ? ' promo-banner--ativo' : ''}`} style={{ backgroundImage: `url(${b.imageUrl})` }}>
          {(b.titulo || b.descricao) && (
            <div className="promo-overlay">
              {b.titulo && <h2 className="promo-titulo">{b.titulo}</h2>}
              {b.descricao && <p className="promo-desc">{b.descricao}</p>}
            </div>
          )}
        </div>
      ))}
      {banners.length > 1 && (
        <>
          <div key={current} className="promo-progress" />
          <div className="promo-dots">
            {banners.map((_, i) => (
              <button key={i} className={`promo-dot${i === current ? ' promo-dot--ativo' : ''}`} onClick={() => onDotClick(i)} aria-label={`Banner ${i + 1}`} />
            ))}
          </div>
        </>
      )}
    </div>
  )
}

// ── Header e Footer compartilhados ──────────────────────────────────────────

function SiteHeader({ paginaAtiva }) {
  return (
    <header className="header">
      <div className="container header-inner">
        <a href="/"><img src={logo} alt="Espaço do Salgado" className="header-logo" /></a>
        <nav className="nav">
          {paginaAtiva === 'pedidos' ? (
            <>
              <a href="/">Início</a>
              <a href="/?pedidos" className="nav-ativo">Pedidos</a>
            </>
          ) : (
            <>
              <a href="#apresentacao">Início</a>
              <a href="#especialidades">Cardápio</a>
              <a href="#endereco">Endereço</a>
              <a href="/?pedidos">Pedidos</a>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}

function SiteFooter({ conteudo }) {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <img src={logo} alt="Espaço do Salgado" className="footer-logo" />
        <div className="footer-text">
          <p className="footer-nome">{conteudo.footerNome}</p>
          <p>{conteudo.footerEndereco}</p>
        </div>
        <div className="footer-contacts">
          <span><IconWhatsApp />{conteudo.telefone}</span>
          <a href={conteudo.instagramUrl} target="_blank" rel="noopener noreferrer" className="footer-insta">
            <IconInstagram />{conteudo.instagram}
          </a>
        </div>
        <p className="footer-copy">{conteudo.footerCopy}</p>
      </div>
    </footer>
  )
}

// ── Admin Login ─────────────────────────────────────────────────────────────

const ADMIN_SESSION_KEY = 'espacodosalgado_admin_auth'

function AdminLogin({ onAuth }) {
  const [user, setUser] = useState('')
  const [pass, setPass] = useState('')
  const [erro, setErro] = useState(false)
  const handleSubmit = (e) => {
    e.preventDefault()
    if (user === import.meta.env.VITE_ADMIN_USER && pass === import.meta.env.VITE_ADMIN_PASS) {
      sessionStorage.setItem(ADMIN_SESSION_KEY, '1'); onAuth()
    } else { setErro(true); setPass('') }
  }
  return (
    <div className="admin-login">
      <div className="admin-login-box">
        <img src={logo} alt="Espaço do Salgado" className="admin-login-logo" />
        <h1 className="admin-login-titulo">Área Restrita</h1>
        <p className="admin-login-sub">Painel Administrativo</p>
        <form className="admin-login-form" onSubmit={handleSubmit}>
          <div className="form-grupo"><label>Usuário</label><input type="text" autoComplete="username" value={user} onChange={e => { setUser(e.target.value); setErro(false) }} required /></div>
          <div className="form-grupo"><label>Senha</label><input type="password" autoComplete="current-password" value={pass} onChange={e => { setPass(e.target.value); setErro(false) }} required /></div>
          {erro && <p className="admin-login-erro">Usuário ou senha incorretos.</p>}
          <button type="submit" className="btn btn-primario" style={{ width: '100%', padding: '13px' }}>Entrar</button>
        </form>
        <a href="/" className="admin-login-voltar">← Voltar ao Site</a>
      </div>
    </div>
  )
}

// ── Admin Produtos ──────────────────────────────────────────────────────────

function AdminProdutos({ produtos, onUpdate }) {
  const [formOpen, setFormOpen] = useState(false)
  const [editIdx, setEditIdx] = useState(null)
  const [draft, setDraft] = useState({ nome: '', preco: '', imageUrl: '', quantidade: 0, descricao: '' })
  const [editandoQtd, setEditandoQtd] = useState(null)
  const [novaQtd, setNovaQtd] = useState('')

  const openAdd = () => { setDraft({ nome: '', preco: '', imageUrl: '', quantidade: 0, descricao: '' }); setEditIdx(null); setFormOpen(true) }
  const openEdit = (i) => { setDraft({ ...produtos[i] }); setEditIdx(i); setFormOpen(true) }
  const closeForm = () => { setFormOpen(false); setEditIdx(null) }
  const handleSave = () => {
    if (!draft.nome.trim()) return
    if (editIdx !== null) onUpdate(prev => prev.map((p, i) => i === editIdx ? { ...draft, id: p.id } : p))
    else onUpdate(prev => [...prev, { ...draft, id: Date.now().toString() }])
    closeForm()
  }
  const handleRemove = (i) => { if (!window.confirm('Remover este produto?')) return; onUpdate(prev => prev.filter((_, idx) => idx !== i)) }
  const handleFile = (e) => {
    const file = e.target.files[0]; if (!file) return
    if (file.size > 3 * 1024 * 1024) { window.alert('Imagem muito grande (máx 3 MB).'); return }
    const reader = new FileReader(); reader.onload = ev => setDraft(p => ({ ...p, imageUrl: ev.target.result })); reader.readAsDataURL(file)
  }
  const salvarQtd = (i) => {
    const qtd = parseInt(novaQtd, 10); if (isNaN(qtd) || qtd < 0) return
    onUpdate(prev => prev.map((p, idx) => idx === i ? { ...p, quantidade: qtd } : p))
    setEditandoQtd(null); setNovaQtd('')
  }

  return (
    <div>
      <div className="admin-toolbar">
        <p className="admin-count">{produtos.length} produto{produtos.length !== 1 ? 's' : ''} cadastrado{produtos.length !== 1 ? 's' : ''}</p>
        <button className="btn btn-primario" onClick={openAdd}>+ Adicionar Produto</button>
      </div>
      {produtos.length === 0 && !formOpen && <p className="admin-vazio">Nenhum produto cadastrado.</p>}
      <div className="admin-list">
        {produtos.map((p, i) => (
          <div key={p.id} className="admin-card">
            <div className="admin-card-thumb" style={{ backgroundImage: p.imageUrl ? `url(${p.imageUrl})` : 'none', backgroundColor: p.imageUrl ? 'transparent' : '#333' }} />
            <div className="admin-card-info"><strong>{p.nome}</strong><span>{p.preco ? `${p.preco} · ` : ''}Estoque: {p.quantidade}</span></div>
            <div className="admin-card-actions">
              {editandoQtd === i ? (
                <div className="admin-qtd-edit">
                  <input type="number" min="0" value={novaQtd} onChange={e => setNovaQtd(e.target.value)} onKeyDown={e => e.key === 'Enter' && salvarQtd(i)} className="admin-qtd-input" autoFocus />
                  <button className="btn btn-primario btn-sm" onClick={() => salvarQtd(i)}>OK</button>
                  <button className="btn btn-dark btn-sm" onClick={() => setEditandoQtd(null)}>X</button>
                </div>
              ) : (
                <button className="btn btn-secundario btn-sm" onClick={() => { setEditandoQtd(i); setNovaQtd(String(p.quantidade)) }}>Qtd: {p.quantidade}</button>
              )}
              <button className="btn btn-dark btn-sm" onClick={() => openEdit(i)}>Editar</button>
              <button className="btn btn-danger btn-sm" onClick={() => handleRemove(i)}>Remover</button>
            </div>
          </div>
        ))}
      </div>
      {formOpen && (
        <div className="admin-form-wrap">
          <h3 className="admin-form-titulo">{editIdx !== null ? 'Editar Produto' : 'Novo Produto'}</h3>
          <div className="admin-form">
            <div className="form-grupo"><label>Nome do Produto *</label><input type="text" placeholder="Ex: Coxinha de Frango" value={draft.nome} onChange={e => setDraft(p => ({ ...p, nome: e.target.value }))} /></div>
            <div className="form-linha">
              <div className="form-grupo"><label>Preço</label><input type="text" placeholder="Ex: R$ 4,50" value={draft.preco} onChange={e => setDraft(p => ({ ...p, preco: e.target.value }))} /></div>
              <div className="form-grupo"><label>Quantidade em Estoque</label><input type="number" min="0" value={draft.quantidade} onChange={e => setDraft(p => ({ ...p, quantidade: parseInt(e.target.value, 10) || 0 }))} /></div>
            </div>
            <div className="form-grupo"><label>Descrição <span className="admin-hint">(opcional)</span></label><input type="text" placeholder="Ex: Recheada com frango e catupiry" value={draft.descricao} onChange={e => setDraft(p => ({ ...p, descricao: e.target.value }))} /></div>
            <div className="form-grupo"><label>URL da Imagem</label><input type="url" placeholder="https://..." value={draft.imageUrl} onChange={e => setDraft(p => ({ ...p, imageUrl: e.target.value }))} /></div>
            <div className="form-grupo"><label>ou fazer Upload <span className="admin-hint">(máx 3 MB)</span></label><input type="file" accept="image/*" onChange={handleFile} /></div>
            {draft.imageUrl && <div className="admin-preview"><img src={draft.imageUrl} alt="pré-visualização" /></div>}
            <div className="admin-form-actions">
              <button className="btn btn-primario" onClick={handleSave} disabled={!draft.nome.trim()}>Salvar Produto</button>
              <button className="btn btn-secundario" onClick={closeForm}>Cancelar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// ── Admin Combos ────────────────────────────────────────────────────────────

function AdminCombos({ combos, onUpdate }) {
  const emptyDraft = () => ({ titulo: '', descricao: '', preco: '', maxSalgadinhos: 100, badge: '', destaque: false, tipos: [''], imageUrl: '' })
  const [formOpen, setFormOpen] = useState(false)
  const [editIdx, setEditIdx] = useState(null)
  const [draft, setDraft] = useState(emptyDraft())

  const openAdd = () => { setDraft(emptyDraft()); setEditIdx(null); setFormOpen(true) }
  const openEdit = (i) => { setDraft({ ...combos[i], tipos: [...combos[i].tipos] }); setEditIdx(i); setFormOpen(true) }
  const closeForm = () => { setFormOpen(false); setEditIdx(null) }
  const handleSave = () => {
    if (!draft.titulo.trim()) return
    const payload = { ...draft, tipos: draft.tipos.filter(t => t.trim()), maxSalgadinhos: parseInt(draft.maxSalgadinhos, 10) || 0 }
    if (editIdx !== null) onUpdate(prev => prev.map((c, i) => i === editIdx ? { ...payload, id: c.id } : c))
    else onUpdate(prev => [...prev, { ...payload, id: Date.now().toString() }])
    closeForm()
  }
  const handleRemove = (i) => { if (!window.confirm('Remover este combo?')) return; onUpdate(prev => prev.filter((_, idx) => idx !== i)) }

  const addTipo = () => setDraft(p => ({ ...p, tipos: [...p.tipos, ''] }))
  const setTipo = (i, v) => setDraft(p => ({ ...p, tipos: p.tipos.map((t, j) => j === i ? v : t) }))
  const removeTipo = (i) => setDraft(p => ({ ...p, tipos: p.tipos.filter((_, j) => j !== i) }))
  const handleFile = (e) => {
    const file = e.target.files[0]; if (!file) return
    if (file.size > 3 * 1024 * 1024) { window.alert('Imagem muito grande (máx 3 MB). Prefira usar uma URL externa.'); return }
    const reader = new FileReader(); reader.onload = ev => setDraft(p => ({ ...p, imageUrl: ev.target.result })); reader.readAsDataURL(file)
  }

  return (
    <div>
      <div className="admin-toolbar">
        <p className="admin-count">{combos.length} combo{combos.length !== 1 ? 's' : ''} cadastrado{combos.length !== 1 ? 's' : ''}</p>
        <button className="btn btn-primario" onClick={openAdd}>+ Adicionar Combo</button>
      </div>
      {combos.length === 0 && !formOpen && <p className="admin-vazio">Nenhum combo cadastrado. Clique em "Adicionar Combo" para começar.</p>}
      <div className="admin-list">
        {combos.map((c, i) => (
          <div key={c.id} className="admin-card">
            {c.imageUrl && <div className="admin-card-thumb" style={{ backgroundImage: `url(${c.imageUrl})` }} />}
            <div className="admin-card-info">
              <strong>{c.titulo}{c.badge ? ` — ${c.badge}` : ''}</strong>
              <span>{c.preco ? `${c.preco} · ` : ''}Máx {c.maxSalgadinhos} · {c.tipos.filter(Boolean).length} tipo{c.tipos.filter(Boolean).length !== 1 ? 's' : ''}</span>
            </div>
            <div className="admin-card-actions">
              <button className="btn btn-dark btn-sm" onClick={() => openEdit(i)}>Editar</button>
              <button className="btn btn-danger btn-sm" onClick={() => handleRemove(i)}>Remover</button>
            </div>
          </div>
        ))}
      </div>
      {formOpen && (
        <div className="admin-form-wrap">
          <h3 className="admin-form-titulo">{editIdx !== null ? 'Editar Combo' : 'Novo Combo'}</h3>
          <div className="admin-form">
            <div className="form-grupo"><label>Título do Combo *</label><input type="text" placeholder="Ex: Combo 100 Mini" value={draft.titulo} onChange={e => setDraft(p => ({ ...p, titulo: e.target.value }))} /></div>
            <div className="form-grupo"><label>Descrição</label><input type="text" placeholder="Ex: Serve até 8 pessoas" value={draft.descricao} onChange={e => setDraft(p => ({ ...p, descricao: e.target.value }))} /></div>
            <div className="form-linha">
              <div className="form-grupo"><label>Preço</label><input type="text" placeholder="R$ 69,90" value={draft.preco} onChange={e => setDraft(p => ({ ...p, preco: e.target.value }))} /></div>
              <div className="form-grupo">
                <label>Máx. de Salgadinhos *</label>
                <input type="number" min="1" placeholder="100" value={draft.maxSalgadinhos} onChange={e => setDraft(p => ({ ...p, maxSalgadinhos: e.target.value }))} />
              </div>
            </div>
            <div className="form-linha">
              <div className="form-grupo"><label>Badge <span className="admin-hint">(opcional, ex: MAIS VENDIDO)</span></label><input type="text" placeholder="MAIS VENDIDO" value={draft.badge} onChange={e => setDraft(p => ({ ...p, badge: e.target.value }))} /></div>
              <div className="form-grupo admin-destaque-check">
                <label className="admin-check-label">
                  <input type="checkbox" checked={draft.destaque} onChange={e => setDraft(p => ({ ...p, destaque: e.target.checked }))} />
                  Destacar este combo
                </label>
              </div>
            </div>

            <div className="form-grupo">
              <label>Tipos de Salgado disponíveis no combo *</label>
              <p className="admin-hint" style={{ marginBottom: 8 }}>O cliente vai distribuir as quantidades entre esses tipos.</p>
              <div className="admin-espec-itens">
                {draft.tipos.map((tipo, i) => (
                  <div key={i} className="admin-espec-item">
                    <input type="text" value={tipo} placeholder={`Tipo ${i + 1} — ex: Coxinha de Frango`} onChange={e => setTipo(i, e.target.value)} />
                    {draft.tipos.length > 1 && <button className="btn btn-danger btn-sm" onClick={() => removeTipo(i)}>−</button>}
                  </div>
                ))}
                <button className="btn btn-dark btn-sm admin-espec-add" onClick={addTipo}>+ Adicionar tipo</button>
              </div>
            </div>

            <div className="form-grupo"><label>URL da Imagem <span className="admin-hint">(opcional)</span></label><input type="url" placeholder="https://..." value={draft.imageUrl} onChange={e => setDraft(p => ({ ...p, imageUrl: e.target.value }))} /></div>
            <div className="form-grupo"><label>ou fazer Upload <span className="admin-hint">(máx 3 MB)</span></label><input type="file" accept="image/*" onChange={handleFile} /></div>
            {draft.imageUrl && <div className="admin-preview"><img src={draft.imageUrl} alt="pré-visualização" /></div>}
            <div className="admin-form-actions">
              <button className="btn btn-primario" onClick={handleSave} disabled={!draft.titulo.trim()}>Salvar Combo</button>
              <button className="btn btn-secundario" onClick={closeForm}>Cancelar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// ── Admin Conteúdo ──────────────────────────────────────────────────────────

function AdminConteudo({ conteudo, onUpdate }) {
  const [draft, setDraft] = useState({ ...conteudo, especialidades: conteudo.especialidades.map(e => ({ ...e, itens: [...e.itens] })) })
  const [salvo, setSalvo] = useState(false)

  const set = (campo, valor) => { setDraft(prev => ({ ...prev, [campo]: valor })); setSalvo(false) }
  const setEsp = (ei, campo, valor) => { setDraft(prev => ({ ...prev, especialidades: prev.especialidades.map((e, i) => i === ei ? { ...e, [campo]: valor } : e) })); setSalvo(false) }
  const setItem = (ei, ii, valor) => { setDraft(prev => ({ ...prev, especialidades: prev.especialidades.map((e, i) => i !== ei ? e : { ...e, itens: e.itens.map((it, j) => j === ii ? valor : it) }) })); setSalvo(false) }
  const addItem = (ei) => { setDraft(prev => ({ ...prev, especialidades: prev.especialidades.map((e, i) => i !== ei ? e : { ...e, itens: [...e.itens, ''] }) })); setSalvo(false) }
  const removeItem = (ei, ii) => { setDraft(prev => ({ ...prev, especialidades: prev.especialidades.map((e, i) => i !== ei ? e : { ...e, itens: e.itens.filter((_, j) => j !== ii) }) })); setSalvo(false) }

  const handleSalvar = () => { onUpdate(draft); setSalvo(true); setTimeout(() => setSalvo(false), 3500) }
  const handleRedefinir = () => { if (!window.confirm('Redefinir todos os textos para os valores padrão?')) return; setDraft({ ...defaultConteudo, especialidades: defaultConteudo.especialidades.map(e => ({ ...e, itens: [...e.itens] })) }); setSalvo(false) }

  const campo = (id, label, tipo = 'text', placeholder = '') => (
    <div className="form-grupo">
      <label>{label}</label>
      {tipo === 'textarea'
        ? <textarea rows={3} value={draft[id]} onChange={e => set(id, e.target.value)} placeholder={placeholder} />
        : <input type={tipo} value={draft[id]} onChange={e => set(id, e.target.value)} placeholder={placeholder} />}
    </div>
  )

  return (
    <div>
      <div className="admin-conteudo-grupo"><h3 className="admin-conteudo-titulo">Hero — Apresentação</h3>{campo('heroTitulo', 'Título Principal')}{campo('heroSub', 'Subtítulo')}{campo('heroDesc', 'Descrição', 'textarea')}</div>
      <div className="admin-conteudo-grupo"><h3 className="admin-conteudo-titulo">Localização e Horários</h3>{campo('endereco', 'Endereço — linha 1')}{campo('enderecoCompl', 'Endereço — linha 2 (bairro, cidade)')}<div className="form-linha">{campo('horarioSemana', 'Horário — Semana')}{campo('horarioSabado', 'Horário — Sábado')}</div>{campo('telefone', 'Telefone (exibição)', 'text', '(14) 99999-9999')}</div>
      <div className="admin-conteudo-grupo"><h3 className="admin-conteudo-titulo">WhatsApp</h3><p className="admin-conteudo-hint">Use somente dígitos com código do país e DDD. Ex: 5514999999999</p><div className="form-linha">{campo('whatsappContato', 'WhatsApp de contato (botões do site)', 'text', '5514999999999')}{campo('whatsappForm', 'WhatsApp dos pedidos (formulário)', 'text', '5514999999999')}</div></div>
      <div className="admin-conteudo-grupo"><h3 className="admin-conteudo-titulo">Redes Sociais</h3><div className="form-linha">{campo('instagram', 'Instagram (@ handle)', 'text', '@espaco.do.salgado')}{campo('instagramUrl', 'URL do Instagram', 'url', 'https://www.instagram.com/...')}</div></div>

      <div className="admin-conteudo-grupo">
        <h3 className="admin-conteudo-titulo">Especialidades do Cardápio</h3>
        <p className="admin-conteudo-hint">Os ícones são fixos; edite títulos, descrições e itens de cada card.</p>
        {draft.especialidades.map((esp, ei) => (
          <div key={ei} className="admin-espec-bloco">
            <p className="admin-espec-num">Card {ei + 1}</p>
            <div className="form-grupo"><label>Título</label><input type="text" value={esp.titulo} onChange={e => setEsp(ei, 'titulo', e.target.value)} /></div>
            <div className="form-grupo"><label>Descrição</label><input type="text" value={esp.desc} onChange={e => setEsp(ei, 'desc', e.target.value)} /></div>
            <div className="form-grupo">
              <label>Itens do menu</label>
              <div className="admin-espec-itens">
                {esp.itens.map((item, ii) => (
                  <div key={ii} className="admin-espec-item">
                    <input type="text" value={item} placeholder={`Item ${ii + 1}`} onChange={e => setItem(ei, ii, e.target.value)} />
                    {esp.itens.length > 1 && <button className="btn btn-danger btn-sm" onClick={() => removeItem(ei, ii)}>−</button>}
                  </div>
                ))}
                <button className="btn btn-dark btn-sm admin-espec-add" onClick={() => addItem(ei)}>+ Adicionar item</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="admin-conteudo-grupo"><h3 className="admin-conteudo-titulo">Rodapé</h3>{campo('footerNome', 'Nome exibido no rodapé')}{campo('footerEndereco', 'Endereço completo no rodapé')}{campo('footerCopy', 'Texto de copyright')}</div>

      <div className="admin-conteudo-salvar">
        <button className="btn btn-primario" onClick={handleSalvar}>{salvo ? 'Salvo com sucesso!' : 'Salvar Alterações'}</button>
        <button className="btn btn-dark btn-sm" onClick={handleRedefinir} style={{ marginLeft: 'auto' }}>Redefinir Padrão</button>
      </div>
      {salvo && <p className="admin-conteudo-ok">Alterações aplicadas ao site imediatamente.</p>}
    </div>
  )
}

// ── Admin Panel ─────────────────────────────────────────────────────────────

function AdminPanel({ banners, onUpdate, produtos, onUpdateProdutos, combos, onUpdateCombos, conteudo, onUpdateConteudo }) {
  const [autenticado, setAutenticado] = useState(() => sessionStorage.getItem(ADMIN_SESSION_KEY) === '1')
  const [aba, setAba] = useState('conteudo')
  const [formOpen, setFormOpen] = useState(false)
  const [editIdx, setEditIdx] = useState(null)
  const [draft, setDraft] = useState({ imageUrl: '', titulo: '', descricao: '' })

  if (!autenticado) return <AdminLogin onAuth={() => setAutenticado(true)} />

  const handleLogout = () => { sessionStorage.removeItem(ADMIN_SESSION_KEY); setAutenticado(false) }
  const mudarAba = (a) => { setAba(a); setFormOpen(false); setEditIdx(null) }
  const openAdd = () => { setDraft({ imageUrl: '', titulo: '', descricao: '' }); setEditIdx(null); setFormOpen(true) }
  const openEdit = (i) => { setDraft({ ...banners[i] }); setEditIdx(i); setFormOpen(true) }
  const closeForm = () => { setFormOpen(false); setEditIdx(null) }
  const handleSave = () => {
    if (!draft.imageUrl.trim()) return
    if (editIdx !== null) onUpdate(prev => prev.map((b, i) => i === editIdx ? { ...draft, id: b.id } : b))
    else onUpdate(prev => [...prev, { ...draft, id: Date.now().toString() }])
    closeForm()
  }
  const handleRemove = (i) => { if (!window.confirm('Remover este banner?')) return; onUpdate(prev => prev.filter((_, idx) => idx !== i)) }
  const handleFile = (e) => {
    const file = e.target.files[0]; if (!file) return
    if (file.size > 3 * 1024 * 1024) { window.alert('Imagem muito grande (máx 3 MB).'); return }
    const reader = new FileReader(); reader.onload = ev => setDraft(p => ({ ...p, imageUrl: ev.target.result })); reader.readAsDataURL(file)
  }

  return (
    <div className="admin">
      <div className="admin-header">
        <img src={logo} alt="Espaço do Salgado" className="admin-logo" />
        <h1 className="admin-titulo">Painel Administrativo</h1>
        <div style={{ display: 'flex', gap: '10px' }}>
          <a href="/" className="btn btn-secundario btn-sm">← Voltar ao Site</a>
          <button className="btn btn-danger btn-sm" onClick={handleLogout}>Sair</button>
        </div>
      </div>
      <div className="admin-tabs">
        <button className={`admin-tab${aba === 'conteudo' ? ' admin-tab--ativo' : ''}`} onClick={() => mudarAba('conteudo')}>Conteúdo</button>
        <button className={`admin-tab${aba === 'combos'   ? ' admin-tab--ativo' : ''}`} onClick={() => mudarAba('combos')}>Combos</button>
        <button className={`admin-tab${aba === 'produtos' ? ' admin-tab--ativo' : ''}`} onClick={() => mudarAba('produtos')}>Produtos</button>
        <button className={`admin-tab${aba === 'banners'  ? ' admin-tab--ativo' : ''}`} onClick={() => mudarAba('banners')}>Banners</button>
      </div>
      <div className="admin-body">
        {aba === 'conteudo' && <AdminConteudo conteudo={conteudo} onUpdate={onUpdateConteudo} />}
        {aba === 'combos'   && <AdminCombos combos={combos} onUpdate={onUpdateCombos} />}
        {aba === 'produtos' && <AdminProdutos produtos={produtos} onUpdate={onUpdateProdutos} />}
        {aba === 'banners'  && (
          <>
            <div className="admin-toolbar">
              <p className="admin-count">{banners.length} banner{banners.length !== 1 ? 's' : ''} cadastrado{banners.length !== 1 ? 's' : ''}</p>
              <button className="btn btn-primario" onClick={openAdd}>+ Adicionar Banner</button>
            </div>
            {banners.length === 0 && !formOpen && <p className="admin-vazio">Nenhum banner cadastrado.</p>}
            <div className="admin-list">
              {banners.map((b, i) => (
                <div key={b.id} className="admin-card">
                  <div className="admin-card-thumb" style={{ backgroundImage: `url(${b.imageUrl})` }} />
                  <div className="admin-card-info"><strong>{b.titulo || `Banner ${i + 1}`}</strong>{b.descricao && <span>{b.descricao}</span>}</div>
                  <div className="admin-card-actions">
                    <button className="btn btn-dark btn-sm" onClick={() => openEdit(i)}>Editar</button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleRemove(i)}>Remover</button>
                  </div>
                </div>
              ))}
            </div>
            {formOpen && (
              <div className="admin-form-wrap">
                <h3 className="admin-form-titulo">{editIdx !== null ? 'Editar Banner' : 'Novo Banner'}</h3>
                <div className="admin-form">
                  <div className="form-grupo"><label>URL da Imagem</label><input type="url" placeholder="https://..." value={draft.imageUrl} onChange={e => setDraft(p => ({ ...p, imageUrl: e.target.value }))} /></div>
                  <div className="form-grupo"><label>ou fazer Upload <span className="admin-hint">(máx 3 MB)</span></label><input type="file" accept="image/*" onChange={handleFile} /></div>
                  {draft.imageUrl && <div className="admin-preview"><img src={draft.imageUrl} alt="pré-visualização" /></div>}
                  <div className="form-grupo"><label>Título <span className="admin-hint">(opcional)</span></label><input type="text" placeholder="Ex: Promoção de Junho" value={draft.titulo} onChange={e => setDraft(p => ({ ...p, titulo: e.target.value }))} /></div>
                  <div className="form-grupo"><label>Descrição <span className="admin-hint">(opcional)</span></label><input type="text" placeholder="Ex: 100 mini salgados por R$ 69,90" value={draft.descricao} onChange={e => setDraft(p => ({ ...p, descricao: e.target.value }))} /></div>
                  <div className="admin-form-actions">
                    <button className="btn btn-primario" onClick={handleSave} disabled={!draft.imageUrl.trim()}>Salvar Banner</button>
                    <button className="btn btn-secundario" onClick={closeForm}>Cancelar</button>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

// ── Página de Pedidos ───────────────────────────────────────────────────────

function PaginaPedidos({ whatsappContato, combos, produtos, produtosDisponiveis, conteudo }) {
  const [comboPedidos, setComboPedidos] = useState({}) // { [comboId]: { [prodId]: { nome, qtd } } }
  const [addForm, setAddForm]           = useState({}) // { [comboId]: { produtoId, qtd } }
  const [qtdsProdutos, setQtdsProdutos] = useState({}) // { [prodId]: number }
  const [carrinho, setCarrinho]         = useState({}) // { [prodId]: { nome, preco, qtd } }

  // ── helpers combo ──────────────────────────────────────────────────────────
  const getComboItens = (comboId) =>
    Object.entries(comboPedidos[comboId] || {})
      .filter(([, item]) => (item.qtd || 0) > 0)
      .map(([prodId, item]) => ({ prodId, ...item }))

  const getComboTotal = (comboId) =>
    getComboItens(comboId).reduce((s, item) => s + (parseInt(item.qtd, 10) || 0), 0)

  const setAddField = (comboId, campo, valor) =>
    setAddForm(prev => ({ ...prev, [comboId]: { ...(prev[comboId] || { produtoId: '', qtd: 1 }), [campo]: valor } }))

  const adicionarAoCombo = (comboId, max) => {
    const form = addForm[comboId] || {}
    if (!form.produtoId) return
    const qtdReq   = Math.max(1, parseInt(form.qtd, 10) || 1)
    const existente = parseInt(comboPedidos[comboId]?.[form.produtoId]?.qtd, 10) || 0
    const espaco   = max - getComboTotal(comboId) + existente
    if (espaco <= 0) { window.alert(`Combo cheio! Máximo de ${max} salgadinhos.`); return }
    const qtdFinal = Math.min(qtdReq, espaco)
    const prod = produtos.find(p => p.id === form.produtoId)
    setComboPedidos(prev => ({
      ...prev,
      [comboId]: { ...(prev[comboId] || {}), [form.produtoId]: { nome: prod?.nome || '', qtd: existente + qtdFinal } }
    }))
    setAddForm(prev => ({ ...prev, [comboId]: { produtoId: '', qtd: 1 } }))
  }

  const removerDoCombo = (comboId, prodId) => {
    setComboPedidos(prev => { const c = { ...(prev[comboId] || {}) }; delete c[prodId]; return { ...prev, [comboId]: c } })
  }

  // ── helpers carrinho ───────────────────────────────────────────────────────
  const adicionarAoCarrinho = (produto) => {
    const qtd = Math.max(1, parseInt(qtdsProdutos[produto.id] || 1, 10))
    if (qtd > produto.quantidade) { window.alert(`Apenas ${produto.quantidade} unidade${produto.quantidade !== 1 ? 's' : ''} disponíveis.`); return }
    setCarrinho(prev => ({ ...prev, [produto.id]: { nome: produto.nome, preco: produto.preco, qtd } }))
  }

  const removerDoCarrinho = (prodId) =>
    setCarrinho(prev => { const c = { ...prev }; delete c[prodId]; return c })

  // ── mensagem formatada unificada ───────────────────────────────────────────
  const temCombosNoCarrinho   = combos.some(c => getComboTotal(c.id) > 0)
  const temProdutosNoCarrinho = Object.keys(carrinho).length > 0
  const temAlgoSelecionado    = temCombosNoCarrinho || temProdutosNoCarrinho

  const handleEnviarPedido = () => {
    if (!temAlgoSelecionado) { window.alert('Seu pedido está vazio!'); return }
    const partes = []
    combos.forEach(combo => {
      const itens = getComboItens(combo.id); if (!itens.length) return
      partes.push([
        `*${combo.titulo}*${combo.preco ? ` — ${combo.preco}` : ''}`,
        ...itens.map(i => `  • ${i.nome}: ${i.qtd} unidade${i.qtd !== 1 ? 's' : ''}`),
        `  _Total: ${getComboTotal(combo.id)} de ${combo.maxSalgadinhos} salgadinhos_`,
      ].join('\n'))
    })
    const prodCarrinho = Object.entries(carrinho)
    if (prodCarrinho.length > 0) {
      partes.push([`*Produtos Individuais*`, ...prodCarrinho.map(([, p]) => `  • ${p.nome}: ${p.qtd} unidade${p.qtd !== 1 ? 's' : ''}${p.preco ? ` (${p.preco}/un)` : ''}`)].join('\n'))
    }
    const msg = ['🥟 *Pedido — Espaço do Salgado*', '─────────────────────────', ...partes.flatMap(p => [p, '']), '─────────────────────────', 'Olá! Gostaria de confirmar a disponibilidade desse pedido.'].join('\n')
    window.open(`https://wa.me/${whatsappContato}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer')
  }

  const temCombos   = combos.length > 0
  const temProdutos = produtosDisponiveis.length > 0

  return (
    <>
      <SiteHeader paginaAtiva="pedidos" />

      <div className="pedidos-hero">
        <div className="container">
          <h1 className="pedidos-hero-titulo">Monte seu Pedido</h1>
          <p className="pedidos-hero-sub">Escolha combos ou produtos individuais e envie tudo em um único pedido.</p>
        </div>
      </div>

      {(temCombos || temProdutos) && (
        <section className="section section-light">
          <div className="container">
            <div className="combos-layout">

              {/* ── Conteúdo principal (esquerda) ────────────────────── */}
              <div className="combos-cards-lista">

                {temCombos && (
                  <>
                    <div className="pedidos-secao-header">
                      <h2 className="section-titulo" style={{ textAlign: 'left', marginBottom: 4 }}>Monte seu Combo</h2>
                      <p className="section-sub" style={{ textAlign: 'left', marginBottom: 24 }}>Selecione os salgadinhos de cada combo. O total não pode ultrapassar o limite configurado.</p>
                    </div>
                    {combos.map(combo => {
                      const total = getComboTotal(combo.id)
                      const max   = combo.maxSalgadinhos
                      const cheio = total >= max
                      const pct   = Math.min(100, max > 0 ? (total / max) * 100 : 0)
                      return (
                        <div key={combo.id} className={`combo-pedido-card${combo.destaque ? ' combo-pedido-card--destaque' : ''}`}>
                          {combo.imageUrl && <img src={combo.imageUrl} alt={combo.titulo} className="combo-pedido-img" />}
                          <div className="combo-pedido-topo">
                            {combo.badge && <span className="combo-badge">{combo.badge}</span>}
                            <h3 className="combo-pedido-nome">{combo.titulo}</h3>
                            {combo.descricao && <p className="combo-pedido-desc">{combo.descricao}</p>}
                            {combo.preco && <p className="combo-pedido-preco">{combo.preco}</p>}
                            <p className="combo-pedido-max">Máximo: {max} salgadinho{max !== 1 ? 's' : ''}</p>
                          </div>

                          {produtos.length === 0 ? (
                            <p className="combo-sem-produtos">Cadastre produtos no admin para montá-los nos combos.</p>
                          ) : (
                            <div className="combo-add-form">
                              <select
                                value={addForm[combo.id]?.produtoId || ''}
                                onChange={e => setAddField(combo.id, 'produtoId', e.target.value)}
                                className="combo-add-select"
                                disabled={cheio}
                              >
                                <option value="">Escolha um salgadinho...</option>
                                {produtos.map(p => <option key={p.id} value={p.id}>{p.nome}</option>)}
                              </select>
                              <input
                                type="number" min="1" max={max}
                                value={addForm[combo.id]?.qtd || 1}
                                onChange={e => setAddField(combo.id, 'qtd', e.target.value)}
                                className="combo-add-qtd"
                                disabled={cheio}
                              />
                              <button
                                className="btn btn-primario btn-sm"
                                onClick={() => adicionarAoCombo(combo.id, max)}
                                disabled={!addForm[combo.id]?.produtoId || cheio}
                              >
                                + Adicionar
                              </button>
                            </div>
                          )}

                          {getComboItens(combo.id).length > 0 && (
                            <div className="combo-itens-adicionados">
                              {getComboItens(combo.id).map(item => (
                                <div key={item.prodId} className="combo-item-linha">
                                  <span className="combo-item-nome">{item.nome}</span>
                                  <span className="combo-item-qtd">{item.qtd} un</span>
                                  <button className="combo-item-remover" onClick={() => removerDoCombo(combo.id, item.prodId)}>✕</button>
                                </div>
                              ))}
                            </div>
                          )}

                          <div className="combo-total-wrap">
                            <div className="combo-total-texto">
                              <span>Total selecionado</span>
                              <span className={cheio ? 'combo-total-ok' : ''}>{total} / {max}</span>
                            </div>
                            <div className="combo-progresso-track">
                              <div className={`combo-progresso-fill${cheio ? ' combo-progresso-fill--cheio' : ''}`} style={{ width: `${pct}%` }} />
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </>
                )}

                {temProdutos && (
                  <>
                    <div className="pedidos-secao-header" style={{ marginTop: temCombos ? 40 : 0 }}>
                      <h2 className="section-titulo" style={{ textAlign: 'left', marginBottom: 4 }}>Produtos Individuais</h2>
                      <p className="section-sub" style={{ textAlign: 'left', marginBottom: 24 }}>Selecione a quantidade e adicione ao pedido.</p>
                    </div>
                    <div className="produtos-grid">
                      {produtosDisponiveis.map(p => (
                        <div key={p.id} className={`produto-card${carrinho[p.id] ? ' produto-card--no-carrinho' : ''}`}>
                          {p.imageUrl && <div className="produto-img-wrap"><img src={p.imageUrl} alt={p.nome} className="produto-img" /></div>}
                          <div className="produto-corpo">
                            <h3 className="produto-nome">{p.nome}</h3>
                            {p.descricao && <p className="produto-desc">{p.descricao}</p>}
                            {p.preco && <div className="produto-preco">{p.preco}</div>}
                            <div className="produto-qtd-wrap">
                              <label htmlFor={`qtd-${p.id}`} className="produto-qtd-label">Quantidade:</label>
                              <input id={`qtd-${p.id}`} type="number" min="1" value={qtdsProdutos[p.id] || 1} onChange={e => setQtdsProdutos(prev => ({ ...prev, [p.id]: e.target.value }))} className="produto-qtd-input" />
                            </div>
                            {carrinho[p.id] ? (
                              <div className="produto-no-carrinho">
                                <span>No pedido: {carrinho[p.id].qtd} un</span>
                                <button className="produto-remover-btn" onClick={() => removerDoCarrinho(p.id)}>Remover</button>
                              </div>
                            ) : (
                              <button onClick={() => adicionarAoCarrinho(p)} className="btn btn-primario produto-btn">
                                Adicionar ao Pedido
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* ── Resumo do pedido (direita) ────────────────────────── */}
              <aside className="combo-resumo">
                <h3 className="combo-resumo-titulo">Resumo do Pedido</h3>

                {!temAlgoSelecionado ? (
                  <p className="combo-resumo-vazio">Monte seu combo ou adicione produtos para ver o resumo aqui.</p>
                ) : (
                  <div className="combo-resumo-lista">
                    {combos.filter(c => getComboTotal(c.id) > 0).map(c => (
                      <div key={c.id} className="combo-resumo-bloco">
                        <p className="combo-resumo-nome">{c.titulo}</p>
                        {getComboItens(c.id).map(item => (
                          <div key={item.prodId} className="combo-resumo-linha">
                            <span>{item.nome}</span><span>{item.qtd} un</span>
                          </div>
                        ))}
                        <p className="combo-resumo-subtotal">{getComboTotal(c.id)}/{c.maxSalgadinhos} salgadinhos{c.preco ? ` · ${c.preco}` : ''}</p>
                      </div>
                    ))}
                    {temProdutosNoCarrinho && (
                      <div className="combo-resumo-bloco">
                        <p className="combo-resumo-nome">Produtos</p>
                        {Object.entries(carrinho).map(([id, item]) => (
                          <div key={id} className="combo-resumo-linha">
                            <span>{item.nome}</span><span>{item.qtd} un</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                <button onClick={handleEnviarPedido} disabled={!temAlgoSelecionado} className="btn btn-primario btn-icon combo-resumo-btn">
                  <IconWhatsApp />Enviar Pedido
                </button>
              </aside>

            </div>
          </div>
        </section>
      )}

      {!temCombos && !temProdutos && (
        <section className="section section-white">
          <div className="container" style={{ textAlign: 'center', padding: '60px 24px' }}>
            <p style={{ fontSize: '1.1rem', color: 'var(--texto-suave)' }}>Em breve novos combos e produtos disponíveis.</p>
            <a href={`https://wa.me/${whatsappContato}`} target="_blank" rel="noopener noreferrer" className="btn btn-primario btn-icon" style={{ marginTop: '24px', display: 'inline-flex' }}>
              <IconWhatsApp />Falar pelo WhatsApp
            </a>
          </div>
        </section>
      )}

      <SiteFooter conteudo={conteudo} />
    </>
  )
}

// ── Dados estáticos ─────────────────────────────────────────────────────────

const diferenciais = [
  { Icone: IconEncomenda, titulo: 'Encomendas', desc: 'O cento perfeito para o seu evento. Pedido com antecedência e entrega garantida.' },
  { Icone: IconEvento,    titulo: 'Eventos',    desc: 'Atendemos festas, aniversários e confraternizações com rapidez e qualidade.' },
  { Icone: IconDelivery,  titulo: 'Delivery',   desc: 'Salgados quentinhos entregues direto na sua casa em Bauru.' },
]

const especialidadesIcones = [IconFrito, IconAssado, IconFesta]

// ── App ─────────────────────────────────────────────────────────────────────

function App() {
  const [banners,       setBanners]       = useState(loadBanners)
  const [currentBanner, setCurrentBanner] = useState(0)
  const [produtos,      setProdutos]      = useState(loadProdutos)
  const [combos,        setCombos]        = useState(loadCombos)
  const [conteudo,      setConteudo]      = useState(loadConteudo)

  const params    = new URLSearchParams(window.location.search)
  const isAdmin   = params.has('admin')
  const isPedidos = params.has('pedidos')

  useEffect(() => { localStorage.setItem(BANNERS_KEY,  JSON.stringify(banners))  }, [banners])
  useEffect(() => { localStorage.setItem(PRODUTOS_KEY, JSON.stringify(produtos)) }, [produtos])
  useEffect(() => { localStorage.setItem(COMBOS_KEY,   JSON.stringify(combos))   }, [combos])
  useEffect(() => { localStorage.setItem(CONTEUDO_KEY, JSON.stringify(conteudo)) }, [conteudo])

  useEffect(() => {
    if (banners.length <= 1) return
    const t = setInterval(() => setCurrentBanner(p => (p + 1) % banners.length), 5000)
    return () => clearInterval(t)
  }, [banners.length])

  useEffect(() => {
    if (currentBanner >= banners.length) setCurrentBanner(0)
  }, [banners.length, currentBanner])

  const produtosDisponiveis = produtos.filter(p => p.quantidade > 0)

  if (isAdmin) {
    return (
      <AdminPanel
        banners={banners}     onUpdate={setBanners}
        produtos={produtos}   onUpdateProdutos={setProdutos}
        combos={combos}       onUpdateCombos={setCombos}
        conteudo={conteudo}   onUpdateConteudo={setConteudo}
      />
    )
  }

  if (isPedidos) {
    return (
      <PaginaPedidos
        whatsappContato={conteudo.whatsappContato}
        combos={combos}
        produtos={produtos}
        produtosDisponiveis={produtosDisponiveis}
        conteudo={conteudo}
      />
    )
  }

  return (
    <>
      <SiteHeader />

      {banners.length > 0 && <PromoCarousel banners={banners} current={currentBanner} onDotClick={setCurrentBanner} />}

      {/* Hero — sem imagem de fundo. Para adicionar: import img from './img/arquivo.ext'
           e adicione style={{ backgroundImage: `url(${img})` }} nesta section */}
      <section id="apresentacao" className="hero">
        <div className="container hero-inner">
          <div className="hero-logo-wrap">
            <img src={logo} alt="Espaço do Salgado" className="hero-logo-redondo" />
          </div>
          <div className="hero-text">
            <span className="hero-badge">Bauru — SP</span>
            <h1>{conteudo.heroTitulo}</h1>
            <p className="hero-sub">{conteudo.heroSub}</p>
            <p className="hero-desc">{conteudo.heroDesc}</p>
            <div className="hero-btns">
              <a href={`https://wa.me/${conteudo.whatsappContato}?text=${encodeURIComponent('Olá! Gostaria de fazer um pedido de salgados.')}`} target="_blank" rel="noopener noreferrer" className="btn btn-primario btn-icon">
                <IconWhatsApp />Fazer Pedido no WhatsApp
              </a>
              <a href="/?pedidos" className="btn btn-hero-sec">Ver Combos e Preços</a>
            </div>
          </div>
        </div>
      </section>

      {/* Diferenciais */}
      <section className="section section-red">
        <div className="container">
          <div className="diferenciais-grid">
            {diferenciais.map((d, i) => (
              <div key={i} className="diferencial-box">
                <div className="servico-icone"><d.Icone /></div>
                <h3>{d.titulo}</h3>
                <p>{d.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Especialidades — agora antes da CTA */}
      <section id="especialidades" className="section section-light">
        <div className="container">
          <h2 className="section-titulo">Nossas Especialidades</h2>
          <p className="section-sub">Trabalhamos com ingredientes selecionados para garantir a máxima qualidade</p>
          <div className="servicos-grid">
            {conteudo.especialidades.map((s, i) => {
              const Icone = especialidadesIcones[i]
              return (
                <div key={i} className="servico-card">
                  {Icone && <div className="servico-icone"><Icone /></div>}
                  <div className="servico-info">
                    <h3>{s.titulo}</h3>
                    <p>{s.desc}</p>
                    <ul className="servico-lista">{s.itens.filter(Boolean).map((item, j) => <li key={j}>{item}</li>)}</ul>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA — agora depois das Especialidades */}
      <section className="section section-white">
        <div className="container home-cta">
          <h2 className="section-titulo">Combos e Produtos</h2>
          <p className="section-sub" style={{ marginBottom: '32px' }}>Monte seu combo, escolha produtos individuais e envie seu pedido pelo WhatsApp.</p>
          <a href="/?pedidos" className="btn btn-primario home-cta-btn">Fazer meu Pedido</a>
        </div>
      </section>

      {/* Endereço */}
      <section id="endereco" className="section section-yellow">
        <div className="container endereco-inner">
          <div className="endereco-info">
            <h2 className="section-titulo left">Como nos encontrar</h2>
            <div className="info-item"><div className="info-icone-wrap"><IconPin /></div><p>{conteudo.endereco}<br />{conteudo.enderecoCompl}</p></div>
            <div className="info-item"><div className="info-icone-wrap"><IconClock /></div><p>{conteudo.horarioSemana}<br />{conteudo.horarioSabado}</p></div>
            <div className="info-item"><div className="info-icone-wrap"><IconPhone /></div><p>{conteudo.telefone}</p></div>
            <div className="info-item"><div className="info-icone-wrap"><IconInstagram /></div><p><a href={conteudo.instagramUrl} target="_blank" rel="noopener noreferrer" className="insta-link">{conteudo.instagram}</a></p></div>
            <a href={`https://wa.me/${conteudo.whatsappContato}`} target="_blank" rel="noopener noreferrer" className="btn btn-primario btn-icon"><IconWhatsApp />Falar pelo WhatsApp</a>
          </div>
          <div className="mapa-wrap">
            <iframe title="Localização Espaço do Salgado" src="https://maps.google.com/maps?q=Rua+Coronel+Antônio+de+Avila+Rebouças+710+Bauru+SP&output=embed" width="100%" height="400" style={{ border: 0, borderRadius: '16px' }} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </section>

      <SiteFooter conteudo={conteudo} />
    </>
  )
}

export default App
