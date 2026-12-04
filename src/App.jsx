import { useState } from 'react'
import { Camera, ChefHat, House, ShoppingBasket, Mic, Bell, Snowflake, Plus, ChevronRight, QrCode } from 'lucide-react'

const tabs = [
  { id: 'pantry', label: 'Mi Despensa', icon: House },
  { id: 'recipes', label: 'Recetas', icon: ChefHat },
  { id: 'shopping', label: 'Compras', icon: ShoppingBasket },
  { id: 'scanner', label: 'Escáner', icon: Camera },
  { id: 'voice', label: 'Voz', icon: Mic },
]

export default function App() {
  const [tab, setTab] = useState('pantry')
  const [toast, setToast] = useState('')
  const notify = (message) => {
    setToast(message)
    window.clearTimeout(window.miseToast)
    window.miseToast = window.setTimeout(() => setToast(''), 2200)
  }

  const pantry = [
    ['Pechuga de pollo','🍗',1,'urgente'], ['Espinaca','🥬',1,'urgente'],
    ['Leche entera','🥛',2,'urgente'], ['Tomates','🍅',3,'pronto'],
    ['Yogurt griego','🍶',4,'pronto'], ['Huevos','🥚',12,'fresco'],
  ]

  return (
    <div className="app-shell">
      <header className="header">
        <div className="brand"><strong>MISE</strong><span>En sintonía contigo</span></div>
        <div className="header-actions">
          <button onClick={() => notify('Comparando los planes MISE')} className="plan">Gratis · 5/5</button>
          <button aria-label="Alertas" onClick={() => notify('No tienes nuevas alertas')} className="icon-button"><Bell size={20}/><i /></button>
          <button aria-label="Perfil de Lily" onClick={() => notify('Hola, Lily')} className="avatar">L</button>
        </div>
      </header>

      <main>
        {tab === 'pantry' && <section>
          <div className="hello"><h1>Hola, Lily 👋</h1><p>Así está tu cocina hoy</p></div>
          <button className="streak" onClick={() => notify('¡12 días cuidando la comida!')}>
            <div><small>Racha Zero-Waste</small><strong>12 días cuidando la comida</strong></div><ChevronRight size={22}/>
          </button>
          <div className="smart-tip">
            <div className="tip-icon"><Snowflake/></div>
            <div><h3>Tu pollo puede durar 30 días más</h3><p>Si no lo usas hoy, mételo al congelador.</p>
              <button onClick={() => notify('Listo, ganaste 30 días más ❄️')}>Congelar pollo</button>
              <button className="link" onClick={() => setTab('recipes')}>Cocinar ahora</button>
            </div>
          </div>
          <div className="quick-actions">
            <button onClick={() => notify('Nueva tarjeta manual')}><Plus/> Tarjeta manual</button>
            <button onClick={() => notify('Canasta básica peruana abierta')}><QrCode/> Canasta Básica</button>
            <button onClick={() => setTab('scanner')}><Camera/> Escanear</button>
          </div>
          {['urgente','pronto','fresco'].map(group => {
            const items = pantry.filter(x => x[3] === group)
            const title = group === 'urgente' ? '🚨 Urgente / Por vencer' : group === 'pronto' ? '⚠️ Para consumir pronto' : '✨ Frescos'
            return <details open key={group}>
              <summary>{title}<b>{items.length}</b></summary>
              <div className="grid">
                {items.map(([name, emoji, days, status]) => <article className={`product ${status}`} key={name}>
                  <span className="emoji">{emoji}</span><div><strong>{name}</strong><small>{days} {days === 1 ? 'día' : 'días'} · Refrigerador</small></div>
                  <button onClick={() => status === 'urgente' ? setTab('recipes') : notify(`${name} agregado a recetas`)}>{status === 'urgente' ? 'Cocinar' : 'Ver recetas'}</button>
                </article>)}
              </div>
            </details>
          })}
        </section>}

        {tab === 'recipes' && <section>
          <div className="hello"><h1>Chefcito</h1><p>¿Qué cocinamos hoy?</p></div>
          <div className="chat"><div className="bubble">Hola, Lily. Veo que el pollo y la espinaca vencen mañana. Tranqui, con esto armamos algo rico.</div>
            <div className="chips"><button onClick={() => notify('Rescatando pollo')}>🍗 Pollo</button><button onClick={() => notify('Rescatando espinaca')}>🥬 Espinaca</button></div>
          </div>
          <h2>Recetas para ti</h2>
          {[
            ['Tallarín verde con pollo','30 min','92%'],
            ['Pollo saltado casero','25 min','88%'],
            ['Omelette de espinaca','15 min','84%'],
          ].map(([name, time, match]) => <button className="recipe" key={name} onClick={() => notify(`${name}: receta abierta`)}>
            <div className="recipe-art">🍲</div><div><small>{match} coincidencia</small><strong>{name}</strong><span>{time} · Media</span></div><ChevronRight/>
          </button>)}
        </section>}

        {tab === 'shopping' && <section><div className="hello"><h1>Lista de compras</h1><p>4 pendientes · S/ 31.80</p></div>
          <div className="shopping-card">
            {['Yogurt natural','Mantequilla','Limones','Ají amarillo en pasta'].map((item,i)=><label key={item}><input type="checkbox" onChange={() => notify(`${item} actualizado`)}/><span>{item}</span><b>{['S/ 6.50','S/ 9.90','S/ 3.50','S/ 5.90'][i]}</b></label>)}
          </div>
          <button className="cta" onClick={() => notify('Compartiendo la lista')}>Compartir lista</button>
        </section>}

        {tab === 'scanner' && <section><div className="hello"><h1>Escáner</h1><p>Foto de alimentos o boleta</p></div>
          <div className="camera"><div className="corners"/><div className="laser"/><span>Apunta al producto</span></div>
          <button className="cta" onClick={() => notify('Producto agregado · Palta Hass 🥑')}><Camera/> Escanear con cámara</button>
        </section>}

        {tab === 'voice' && <section><div className="hello"><h1>Mise Voz</h1><p>Cuéntame qué cocinamos</p></div>
          <button className="mic-button" onClick={() => notify('Escuchando…')}><Mic size={36}/></button><p className="voice-copy">Toca y habla</p>
        </section>}
      </main>

      <nav>{tabs.map(({id,label,icon:Icon}) => <button key={id} className={tab === id ? 'active' : ''} onClick={() => setTab(id)}><span><Icon size={21} fill={tab === id ? 'currentColor' : 'none'} /></span><small>{label}</small></button>)}</nav>
      {toast && <div className="toast">{toast}</div>}
    </div>
  )
}
