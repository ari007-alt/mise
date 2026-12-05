import { useRef, useState } from 'react'
import {
  ArrowLeft, ArrowRight, Bell, Camera, Check, ChefHat, ChevronRight, CircleHelp,
  Clock3, Copy, House, Instagram, ListChecks, Mic, Minus, Plus, ShoppingBasket,
  Sparkles, StepForward, Trash2, Upload, Volume2, X, Youtube,
} from 'lucide-react'

const tabs = [
  { id: 'pantry', label: 'Despensa', icon: House },
  { id: 'recipes', label: 'Recetas', icon: ChefHat },
  { id: 'shopping', label: 'Compras', icon: ShoppingBasket },
  { id: 'scanner', label: 'Escáner', icon: Camera },
  { id: 'voice', label: 'Voz', icon: Mic },
]

const recipes = [
  { name: 'Tallarín verde con pollo', time: '30 min', match: 92, emoji: '🍝', steps: ['Corta la cebolla en brunoise y dora el pollo en una sartén caliente.', 'Licúa la espinaca con albahaca, queso y un chorrito de leche.', 'Cocina los tallarines. Reserva una taza del agua de cocción.', 'Mezcla la salsa con los fideos y sirve con el pollo doradito.'] },
  { name: 'Pollo saltado casero', time: '25 min', match: 88, emoji: '🍳', steps: ['Corta la cebolla en brunoise y el tomate en gajos.', 'Dora el pollo en una sartén muy caliente con un poquito de aceite.', 'Añade la cebolla, el tomate y un chorrito de sillao.', 'Sirve con arroz y disfruta recién hecho.'] },
  { name: 'Omelette de espinaca y queso', time: '15 min', match: 84, emoji: '🍳', steps: ['Pica la cebolla en brunoise y saltea la espinaca por un minuto.', 'Bate los huevos con una pizca de sal y pimienta.', 'Vierte los huevos en una sartén y agrega la espinaca y el queso.', 'Dobla el omelette cuando el centro aún esté suave.'] },
  { name: 'Crema de espinaca', time: '30 min', match: 78, emoji: '🥣', steps: ['Pica la cebolla en brunoise y sofríela hasta que quede transparente.', 'Añade espinaca y papa en cubitos; cubre con agua o caldo.', 'Cocina hasta que la papa esté suave y licúa con cuidado.', 'Termina con un chorrito de leche y sirve tibia.'] },
]

const initialShopping = [
  { name: 'Yogurt natural', price: 6.5, done: false },
  { name: 'Mantequilla', price: 9.9, done: false },
  { name: 'Leche evaporada', price: 4.2, done: true },
  { name: 'Limones', price: 3.5, done: false },
  { name: 'Culantro', price: 1.5, done: false },
]

function Modal({ title, children, onClose }) {
  return <div className="overlay" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
    <section className="modal" role="dialog" aria-modal="true" aria-label={title}>
      <div className="modal-heading"><h2>{title}</h2><button className="round-icon" onClick={onClose} aria-label="Cerrar"><X size={20}/></button></div>
      {children}
    </section>
  </div>
}

function OnionIllustration() {
  return <svg className="onion-drawing" viewBox="0 0 360 200" role="img" aria-label="Dibujo de cebolla y cuchillo">
    <rect x="1" y="1" width="358" height="198" rx="22" fill="#eff6ff" />
    <path d="M94 137c-5-40 20-70 51-76 9-24 47-24 57 0 31 7 54 37 49 76-5 35-33 47-78 47s-73-12-79-47Z" fill="#fff" stroke="#2563eb" strokeWidth="5"/>
    <path d="M145 66c-5 28 7 37 10 54m46-54c5 28-7 37-10 54m-22-61c-4 29-3 46 0 61m-38 15h83m-88 18h93m-81 17h69" fill="none" stroke="#60a5fa" strokeWidth="3" strokeLinecap="round"/>
    <path d="m246 37 51 24-10 15-54-18Z" fill="#93c5fd" stroke="#2563eb" strokeWidth="4"/><path d="m232 58 57 20-48 61-25-10Z" fill="#fff" stroke="#2563eb" strokeWidth="4"/><path d="m282 77 19 7-5 12-19-7m-39 16-8 9m18-1-8 9m18-1-8 9" stroke="#2563eb" strokeWidth="4" strokeLinecap="round"/>
    <path d="M74 165h209" stroke="#bfdbfe" strokeWidth="5" strokeLinecap="round"/>
  </svg>
}

function MiseFace({ listening }) {
  return <div className={`mise-face ${listening ? 'listening' : ''}`} aria-label="Carita de Mise">
    <div className="face-sparkle sparkle-one">✦</div><div className="face-sparkle sparkle-two">✦</div>
    <div className="face-eyes"><i/><i/></div><div className="face-cheeks"><i/><i/></div><div className="face-smile"/>
  </div>
}

export default function App() {
  const [tab, setTab] = useState('pantry')
  const [toast, setToast] = useState('')
  const [recipe, setRecipe] = useState(null)
  const [cooking, setCooking] = useState(false)
  const [step, setStep] = useState(0)
  const [techniqueOpen, setTechniqueOpen] = useState(false)
  const [shareOpen, setShareOpen] = useState(false)
  const [scannerOpen, setScannerOpen] = useState(false)
  const [list, setList] = useState(initialShopping)
  const [listTextOnly, setListTextOnly] = useState(false)
  const [listPrices, setListPrices] = useState(true)
  const [listInput, setListInput] = useState('')
  const [listCategory, setListCategory] = useState('Verduras')
  const [listening, setListening] = useState(false)
  const [fileName, setFileName] = useState('')
  const [scanMode, setScanMode] = useState('alimentos')
  const cameraInput = useRef(null)
  const galleryInput = useRef(null)
  const notify = (message) => {
    setToast(message)
    window.clearTimeout(window.miseToast)
    window.miseToast = window.setTimeout(() => setToast(''), 2600)
  }
  const pending = list.filter((item) => !item.done)
  const total = pending.reduce((sum, item) => sum + item.price, 0)
  const shoppingText = `${listTextOnly ? pending : list}.map` // Used only as a guard below; build the share text from current items.
  const shareText = (listTextOnly ? pending : list).map((item) => `${item.done ? '✓' : '○'} ${item.name}${listPrices ? ` · S/ ${item.price.toFixed(2)}` : ''}`).join('\n')

  const shareTo = async (target) => {
    if (target === 'WhatsApp') {
      window.open(`https://wa.me/?text=${encodeURIComponent(`Mi lista de compras MISE\n${shareText}`)}`, '_blank', 'noopener,noreferrer')
      setShareOpen(false)
      return
    }
    try {
      await navigator.clipboard.writeText(`Mi lista de compras MISE\n${shareText}`)
      notify(`Lista copiada. Ya puedes compartirla en ${target} ✨`)
    } catch {
      notify(`Tu lista está lista para compartir en ${target}`)
    }
    setShareOpen(false)
  }

  const addShoppingItem = (event) => {
    event.preventDefault()
    const name = listInput.trim()
    if (!name) return notify('Escribe el nombre del producto primero')
    if (list.some((item) => item.name.toLowerCase() === name.toLowerCase())) return notify('Ese producto ya está en tu lista')
    setList((current) => [...current, { name, price: 0, done: false, category: listCategory }])
    setListInput('')
    notify(`${name} agregado a ${listCategory.toLowerCase()} 🛒`)
  }

  const openRecipe = (item) => { setRecipe(item); setCooking(false); setStep(0) }
  const goBackFromRecipe = () => { setRecipe(null); setCooking(false); setStep(0) }
  const renderInstruction = (text) => {
    const parts = text.split(/(brunoise)/gi)
    return parts.map((part, index) => part.toLowerCase() === 'brunoise'
      ? <button className="term-link" key={`${part}-${index}`} onClick={() => setTechniqueOpen(true)}>{part}</button>
      : part)
  }

  return <div className="app-shell">
    <header className="header">
      <button className="brand" onClick={() => { setTab('pantry'); goBackFromRecipe() }} aria-label="Ir al inicio"><strong>MISE</strong><span>En sintonía contigo</span></button>
      <div className="header-actions">
        <button onClick={() => notify('Plan Gratis · S/ 0 · Plus S/ 14.90 · Pro S/ 29.90')} className="plan">Gratis · 5/5</button>
        <button aria-label="Alertas" onClick={() => notify('Todo en calma. No tienes alertas nuevas')} className="icon-button"><Bell size={19}/><i/></button>
        <button aria-label="Perfil de Lily" onClick={() => notify('¡Hola, Lily! Tu cocina va muy bien')} className="avatar">L</button>
      </div>
    </header>

    <main key={`${tab}-${recipe?.name ?? ''}-${cooking}`}>
      {recipe ? <section className="recipe-view">
        <button className="back-button" onClick={goBackFromRecipe}><ArrowLeft size={18}/> Volver a recetas</button>
        <div className="hello"><h1>{cooking ? 'Manos a la cocina' : recipe.name}</h1><p>{cooking ? 'Vamos paso a paso, sin apuro' : `${recipe.time} · Fácil de seguir`}</p></div>
        {cooking ? <>
          <div className="slide-frame">
            <div className="slide-meta"><span>PASO {step + 1} DE {recipe.steps.length}</span><span>{recipe.emoji}</span></div>
            <OnionIllustration/>
            <p>{renderInstruction(recipe.steps[step])}</p>
          </div>
          <div className="step-progress">{recipe.steps.map((_, index) => <i className={index <= step ? 'filled' : ''} key={index}/>)}</div>
          <div className="step-controls">
            <button className="secondary-button" disabled={step === 0} onClick={() => setStep((current) => Math.max(0, current - 1))}><ArrowLeft size={18}/> Anterior</button>
            {step < recipe.steps.length - 1
              ? <button className="cta" onClick={() => setStep((current) => Math.min(recipe.steps.length - 1, current + 1))}>Siguiente <ArrowRight size={18}/></button>
              : <button className="cta" onClick={() => { setCooking(false); notify('¡Qué rico! Receta completada 💙') }}><Check size={18}/> Terminé</button>}
          </div>
          <button className="text-action" onClick={() => setTechniqueOpen(true)}><CircleHelp size={17}/> ¿Qué significa “brunoise”?</button>
        </> : <>
          <div className="detail-art">{recipe.emoji}</div>
          <div className="recipe-facts"><span><Clock3 size={16}/> {recipe.time}</span><span><Sparkles size={16}/> {recipe.match}% con tu despensa</span></div>
          <div className="card ingredient-card"><h2>Lo que necesitas</h2><p>Pollo · espinaca · cebolla · queso · tallarines</p><p className="muted">Si algo te falta, puedes agregarlo a tu lista de compras.</p></div>
          <h2 className="section-title">Preparación</h2>
          <div className="step-list">{recipe.steps.map((instruction, index) => <button key={instruction} onClick={() => { setCooking(true); setStep(index) }}><span>{index + 1}</span><p>{renderInstruction(instruction)}</p><ChevronRight size={18}/></button>)}</div>
          <button className="cta full-cta" onClick={() => { setCooking(true); setStep(0) }}><ChefHat size={19}/> Empezar a cocinar</button>
        </>}
      </section> : <>
        {tab === 'pantry' && <section>
          <div className="hello"><h1>Hola, Lily 👋</h1><p>Así está tu cocina hoy</p></div>
          <button className="streak" onClick={() => notify('¡12 días cuidando la comida! Un gran hábito 💙')}><div><small>Racha Zero-Waste</small><strong>12 días cuidando la comida</strong><span>Hogar compartido · 2 personas</span></div><ChevronRight size={22}/></button>
          <div className="smart-tip"><div className="tip-icon">❄️</div><div><h3>Tu pollo puede durar 30 días más</h3><p>Si no lo usas hoy, congélalo y lo disfrutas después.</p><button onClick={() => notify('Listo, ganaste 30 días más ❄️')}>Congelar pollo</button><button className="link" onClick={() => setTab('recipes')}>Cocinar ahora</button></div></div>
          <div className="quick-actions"><button onClick={() => notify('Tarjeta manual: elige un producto para agregar')}><Plus/> Tarjeta manual</button><button onClick={() => notify('Canasta Básica Peruana lista para personalizar')}><ListChecks/> Canasta Básica</button><button onClick={() => setTab('scanner')}><Camera/> Escanear</button></div>
          <div className="banner"><span>✨ MISE está en camino. ¿Quieres probar la versión beta?</span><button onClick={() => notify('¡Gracias por sumarte a la beta! 💙')}>Quiero ser parte</button></div>
          <h2 className="section-title">Tu despensa</h2>
          {[['🚨 Por vencer pronto', [['Pechuga de pollo','🍗',1],['Espinaca','🥬',1],['Leche entera','🥛',2]]], ['⚠️ Para consumir pronto', [['Tomates','🍅',3],['Yogurt griego','🍶',4],['Queso fresco','🧀',5]]], ['✨ Frescos', [['Huevos','🥚',12],['Manzanas','🍎',8],['Papas','🥔',15]]]].map(([title, items]) => <details className="pantry-section" open key={title}><summary>{title}<b>{items.length}</b><ChevronRight className="accordion-arrow" size={18}/></summary><div className="grid">{items.map(([name, emoji, days]) => <button className="product" key={name} onClick={() => notify(`${name}: ${days} días · Toca “Cocinar ahora” para ver ideas`)}><span className="emoji">{emoji}</span><span className="product-copy"><strong>{name}</strong><small>Vence en {days} {days === 1 ? 'día' : 'días'}</small></span><ChevronRight size={16}/></button>)}</div></details>)}
        </section>}

        {tab === 'recipes' && <section><div className="hello"><h1>Chefcito</h1><p>Recetas ricas con lo que ya tienes</p></div><div className="chat"><div className="bubble">Hola, Lily. El pollo y la espinaca quieren ser parte de algo rico. ¿Qué preparamos?</div><div className="chips"><button onClick={() => notify('Buscando ideas con pollo 🍗')}>🍗 Pollo</button><button onClick={() => notify('Buscando ideas con espinaca 🥬')}>🥬 Espinaca</button></div></div><div className="section-heading"><h2>Para ti hoy</h2><button onClick={() => notify('Mostrando recetas según lo que vence primero')}>Ver todas <ChevronRight size={16}/></button></div>{recipes.map((item) => <button className="recipe" key={item.name} onClick={() => openRecipe(item)}><div className="recipe-art">{item.emoji}</div><div className="recipe-copy"><small>{item.match}% coincide con tu despensa</small><strong>{item.name}</strong><span>{item.time} · Fácil de seguir</span></div><ChevronRight size={19}/></button>)}</section>}

        {tab === 'shopping' && <section><div className="section-heading"><div className="hello"><h1>Lista de compras</h1><p>{pending.length} pendientes · S/ {total.toFixed(2)}</p></div><button className="share-top" onClick={() => setShareOpen(true)}><Upload size={17}/> Compartir</button></div><div className="shopping-card">{list.map((item) => <div className={`shopping-row ${item.done ? 'checked' : ''}`} key={item.name}><button className="check-button" aria-label={`Marcar ${item.name}`} onClick={() => { setList((current) => current.map((entry) => entry.name === item.name ? { ...entry, done: !entry.done } : entry)); notify(`${item.name} actualizado`) }}>{item.done && <Check size={14}/>}</button><span>{item.name}</span><b>S/ {item.price.toFixed(2)}</b><button className="trash-button" aria-label={`Eliminar ${item.name}`} onClick={() => { setList((current) => current.filter((entry) => entry.name !== item.name)); notify(`${item.name} eliminado`) }}><Trash2 size={16}/></button></div>)}</div><form className="add-item" onSubmit={addShoppingItem}><input value={listInput} onChange={(event) => setListInput(event.target.value)} placeholder="Agregar producto…"/><select value={listCategory} onChange={(event) => setListCategory(event.target.value)} aria-label="Categoría"><option>Verduras</option><option>Lácteos</option><option>Abarrotes</option></select><button aria-label="Agregar producto"><Plus size={19}/></button></form><button className="cta full-cta" onClick={() => { const count = list.filter((item) => item.done).length; notify(count ? `${count} productos marcados para pasar a tu despensa 🛒` : 'Marca lo que ya compraste y lo pasamos a tu despensa') }}><Check size={18}/> Ya compré lo marcado</button></section>}

        {tab === 'scanner' && <section><div className="hello"><h1>Escáner</h1><p>Tu despensa, en un clic</p></div><div className="mode-switch"><button className={scanMode === 'alimentos' ? 'selected' : ''} onClick={() => setScanMode('alimentos')}>📸 Alimentos</button><button className={scanMode === 'boleta' ? 'selected' : ''} onClick={() => setScanMode('boleta')}>🧾 Boleta</button></div><div className="scan-info">Te quedan <b>5 de 5 escaneos</b> esta semana</div><div className="camera"><div className="corners"/><div className="laser"/><Camera size={35}/><span>{fileName || (scanMode === 'alimentos' ? 'Acomoda tus alimentos en el marco' : 'Encuadra la boleta completa')}</span></div><button className="cta full-cta" onClick={() => setScannerOpen(true)}><Camera size={18}/> Elegir cámara o galería</button><p className="muted center">También puedes escoger una foto que ya tengas.</p><input ref={cameraInput} className="visually-hidden" type="file" accept="image/*" capture="environment" onChange={(event) => { const file = event.target.files?.[0]; if (file) { setFileName(file.name); notify(`Foto seleccionada: ${file.name}`) } }}/><input ref={galleryInput} className="visually-hidden" type="file" accept="image/*" onChange={(event) => { const file = event.target.files?.[0]; if (file) { setFileName(file.name); notify(`Imagen seleccionada: ${file.name}`) } }}/></section>}

        {tab === 'voice' && <section className="voice-screen"><div className="hello"><h1>Mise Voz</h1><p>Estoy aquí para cocinar contigo</p></div><div className="face-stage"><MiseFace listening={listening}/><div className="voice-orbit orbit-one"/><div className="voice-orbit orbit-two"/></div><h2 className="voice-prompt">{listening ? 'Te escucho…' : '¿Qué se te antoja hoy?'}</h2><p className="muted center">Cuéntame qué tienes y armamos algo rico.</p><button className={`mic-button ${listening ? 'is-listening' : ''}`} onClick={() => { setListening((current) => !current); notify(listening ? 'Listo, dejé de escuchar' : 'Escuchando… cuéntame qué cocinamos') }}><Mic size={24}/></button><button className="text-action" onClick={() => notify('MISE: puedo ayudarte a aprovechar lo que tienes en casa')}><Volume2 size={17}/> Escuchar una sugerencia</button></section>}
      </>}
    </main>

    {!cooking && !recipe && <nav>{tabs.map(({ id, label, icon: Icon }) => <button key={id} className={tab === id ? 'active' : ''} onClick={() => setTab(id)}><span><Icon size={20}/></span><small>{label}</small></button>)}</nav>}

    {shareOpen && <Modal title="Comparte tu lista" onClose={() => setShareOpen(false)}><p className="muted">Así se verá tu lista para compartir:</p><div className="share-preview">{shareText || 'Tu lista está vacía.'}</div><label className="toggle-row"><span>Incluir precios</span><input type="checkbox" checked={listPrices} onChange={(event) => setListPrices(event.target.checked)}/></label><label className="toggle-row"><span>Solo pendientes</span><input type="checkbox" checked={listTextOnly} onChange={(event) => setListTextOnly(event.target.checked)}/></label><div className="share-options"><button onClick={() => shareTo('WhatsApp')} className="share-option whatsapp"><span>◉</span> WhatsApp</button><button onClick={() => shareTo('Instagram')} className="share-option"><Instagram size={19}/> Instagram</button><button onClick={() => shareTo('TikTok')} className="share-option"><span className="tiktok-mark">♪</span> TikTok</button><button onClick={() => shareTo('Messenger')} className="share-option"><span>➤</span> Messenger</button><button onClick={async () => { try { await navigator.clipboard.writeText(`Mi lista de compras MISE\n${shareText}`); notify('Lista copiada al portapapeles ✨') } catch { notify('No se pudo copiar. Prueba compartir por WhatsApp') }; setShareOpen(false) }} className="share-option"><Copy size={18}/> Copiar texto</button></div></Modal>}

    {scannerOpen && <Modal title="Elige cómo agregar tu foto" onClose={() => setScannerOpen(false)}><p className="muted">Puedes usar una foto nueva o elegir una de tu galería.</p><button className="picker-action" onClick={() => { setScannerOpen(false); cameraInput.current?.click() }}><span className="picker-icon"><Camera/></span><span><b>Abrir cámara</b><small>Tomar una foto ahora</small></span><ChevronRight/></button><button className="picker-action" onClick={() => { setScannerOpen(false); galleryInput.current?.click() }}><span className="picker-icon"><Upload/></span><span><b>Elegir de galería</b><small>Usar una imagen guardada</small></span><ChevronRight/></button></Modal>}

    {techniqueOpen && <Modal title="Corte brunoise" onClose={() => setTechniqueOpen(false)}><OnionIllustration/><p className="technique-definition"><b>Brunoise</b> es un corte en cubitos pequeños y parejos, de unos 3 mm. Ayuda a que la cebolla se cocine rápido y se integre bien en la receta.</p><ol className="technique-steps"><li>Corta la cebolla por la mitad y retira los extremos.</li><li>Haz cortes finos paralelos, sin llegar hasta la raíz.</li><li>Gira la cebolla y corta en sentido contrario para formar cubitos.</li></ol><button className="cta full-cta" onClick={() => setTechniqueOpen(false)}>Entendido, sigamos cocinando</button></Modal>}
    {toast && <div className="toast">{toast}</div>}
  </div>
}
