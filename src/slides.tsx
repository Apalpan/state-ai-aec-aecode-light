import type { CSSProperties, ReactNode } from 'react'
import Figure from './components/Figure'
import StatCard from './components/StatCard'
import AnimatedValue from './components/CountUp'
import { ConceptLadder, GenAIProcess, PricingTiers, Timeline, ToolBoard } from './components/Visuals'
import type { SlideDef } from './components/Deck'
import type { Figure as Fig } from './lib/chartOptions'
import global from '../data/global.json'
import sources from '../data/sources.json'
import worldRaw from '../data/world.json'

const W: any = worldRaw
const PDF = `${import.meta.env.BASE_URL}Informe-IA-AEC-2026.pdf`
const st = (i: number): CSSProperties => ({ ['--i' as any]: i })

function Head({ num, eyebrow, title, lead }: { num: string; eyebrow: string; title: ReactNode; lead?: ReactNode }) {
  return (
    <header className="s-head up" style={st(0)}>
      <p className="eyebrow"><span className="idx">{num}</span> {eyebrow}</p>
      <h2 className="s-title">{title}</h2>
      <div className="kicker-line" />
      {lead && <p className="lead">{lead}</p>}
    </header>
  )
}

function Insights({ items }: { items: string[] }) {
  return <ul className="insights compact">{items.map((t, i) => <li key={i} dangerouslySetInnerHTML={{ __html: t }} />)}</ul>
}

function SourceNote({ fig }: { fig: any }) {
  return <p className="src-note up" style={st(3)}><b>Fuente:</b> {fig.source}{fig.note ? <> · {fig.note}</> : null}</p>
}

function PresenterNote({ children, i = 2 }: { children: ReactNode; i?: number }) {
  return <div className="presenter-note up" style={st(i)}>{children}</div>
}

function Cover() {
  return (
    <div className="cover">
      <img className="cover-logo up" style={st(0)} src={`${import.meta.env.BASE_URL}assets/aecode-logo-principal-fondo-blanco.png`} alt="AECODE" />
      <p className="cover-eyebrow up" style={st(1)}>AECODE Light · Masterclass para profesionales AEC</p>
      <h1 className="cover-title up" style={st(2)}>
        Estado actual de la <span className="grad">Inteligencia Artificial</span><br />y oportunidad en AEC
      </h1>
      <p className="cover-lead up" style={st(3)}>
        Una lectura clara para entender qué cambió, qué pueden hacer los modelos actuales y por qué arquitectura, ingeniería y construcción necesitan convertir la IA en habilidad, proceso y evidencia.
      </p>
      <div className="cover-meta up" style={st(4)}>
        <span className="chip">AI Construction Summit</span>
        <span className="chip">Reto IA 3 Días</span>
        <span className="chip">Radar AECODE 2026</span>
        <span className="chip">{global.meta.event}</span>
      </div>
    </div>
  )
}

const PARADOX = [
  { v: 'US$13T+', l: 'ecosistema construcción global', s: 'McKinsey / BCG / Oxford Economics', a: 'blue' },
  { v: '0,7%', l: 'productividad anual histórica en construcción', s: 'McKinsey 2025', a: 'red' },
  { v: '84,8%', l: 'exposición potencial a IA en arquitectura e ingeniería', s: 'Anthropic Economic Index', a: 'green' },
]

function ParadoxSlide() {
  return (
    <>
      <Head num="00" eyebrow="El punto de partida" title="La paradoja del AEC"
        lead="El sector que más construye valor físico todavía captura poco valor digital. La IA no llega como moda: llega como una forma nueva de crear, consultar, comparar, automatizar y decidir." />
      <div className="paradox-board up" style={st(1)}>
        {PARADOX.map((a, i) => (
          <div key={i} className={`anchor ${a.a}`}>
            <div className="v tnum"><AnimatedValue text={a.v} /></div>
            <div className="l">{a.l}</div>
            <div className="s">{a.s}</div>
          </div>
        ))}
        <div className="paradox-flow">
          <span>Mercado enorme</span>
          <span className="pf-dot" />
          <span>Productividad baja</span>
          <span className="pf-dot" />
          <span>IA como palanca</span>
        </div>
      </div>
    </>
  )
}

function CoreIdeaSlide() {
  return (
    <div className="thesis">
      <p className="thesis-kicker up" style={st(0)}>Idea central</p>
      <p className="thesis-lead up" style={st(1)}>La brecha no está entre humanos e IA.</p>
      <p className="thesis-hl up" style={st(2)}>Está entre quien usa la IA como chat y quien la convierte en sistema de trabajo.</p>
      <p className="thesis-foot up" style={st(3)}>En AEC esa brecha es una oportunidad de productividad, seguridad, trazabilidad y aprendizaje verificable.</p>
    </div>
  )
}

function AdoptionSpeedSlide() {
  return (
    <>
      <Head num="01" eyebrow="La velocidad" title="La adopción más rápida de la historia"
        lead="Ni la computadora, ni internet, ni el smartphone se expandieron tan rápido. Lo que antes tomaba años ahora ocurre en meses." />
      <div className="slide-two up" style={st(1)}>
        <Figure fig={W.adoptionSpeed as Fig} height={270} />
        <div className="grid stat-col">{W.reach.stats.map((s: any, i: number) => <StatCard key={i} {...s} />)}</div>
      </div>
      <PresenterNote>
        <b>Para explicar en vivo:</b> la velocidad de adopción importa porque reduce el tiempo disponible para aprender. En AEC no basta con observar: hay que practicar con casos, documentos, datos y procesos reales.
      </PresenterNote>
    </>
  )
}

function FrontierSlide() {
  const f = W.frontier
  return (
    <>
      <Head num="02" eyebrow="La frontera, en vivo" title="Claude Fable 5: la frontera se movió ayer"
        lead="La IA cambia en tiempo real. El 9 de junio de 2026 Anthropic anunció Claude Fable 5 y Mythos 5, orientados a conocimiento complejo, software, visión, memoria y ciencias de la vida." />
      <div className="frontier-showcase up" style={st(1)}>
        <div className="frontier-card">
          <span className="frontier-flag"><span className="pulse" aria-hidden="true" /> Anunciado · 9 jun 2026</span>
          <div className="model-orbit" aria-hidden="true">
            <span />
            <span />
            <span />
            <b>Fable 5</b>
          </div>
          <h3>El mensaje para la clase</h3>
          <p>No memorices marcas. Aprende a leer capacidad, contexto, costo, seguridad y tarea. El modelo que hoy lidera puede cambiar mañana.</p>
        </div>
        <div className="grid g2 keep stat-grid">
          {f.stats.map((s: any, i: number) => <StatCard key={i} {...s} />)}
        </div>
      </div>
      <p className="src-note up" style={st(3)}><b>Fuente:</b> {f.source} · {f.note}</p>
    </>
  )
}

function HistorySlide() {
  return (
    <>
      <Head num="03" eyebrow="Contexto" title="Historia breve de la IA: de teoría a sistema operativo"
        lead="La IA no apareció de la nada. Es el resultado de 70 años de investigación que se aceleraron con deep learning, el Transformer y la llegada de modelos generativos al público." />
      <Timeline events={W.history.events} />
      <SourceNote fig={W.history} />
    </>
  )
}

const FOUNDATIONS = [
  { k: 'IA', d: 'Sistemas que realizan tareas asociadas a inteligencia: percibir, razonar, generar o decidir.', icon: 'AI' },
  { k: 'Machine Learning', d: 'La máquina aprende patrones desde datos, sin programar cada regla a mano.', icon: 'ML' },
  { k: 'Deep Learning', d: 'Redes neuronales profundas capaces de reconocer patrones complejos.', icon: 'DL' },
  { k: 'Modelo', d: 'El resultado entrenado que usamos para responder, clasificar, crear o predecir.', icon: 'M' },
]

function FoundationsSlide() {
  return (
    <>
      <Head num="04" eyebrow="Fundamentos" title="Conceptos clave para dominar la IA como habilidad"
        lead="Antes de hablar de herramientas, conviene ordenar el lenguaje. La IA es el paraguas; machine learning, deep learning y modelos son capas del mismo sistema." />
      <div className="foundations up" style={st(1)}>
        <div className="foundation-nest" aria-hidden="true">
          {FOUNDATIONS.map((f, i) => <span key={f.k} style={st(i)}>{f.icon}</span>)}
        </div>
        <div className="foundation-list">
          {FOUNDATIONS.map((f, i) => (
            <div className="foundation-item" key={f.k} style={st(i + 1)}>
              <b>{f.k}</b>
              <p>{f.d}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

function LanguageSlide() {
  const items = [
    { k: 'LLM', does: 'Modelo entrenado para entender y generar lenguaje.', risk: 'No conoce verdad: calcula probabilidad.', lvl: 1 },
    { k: 'Prompt', does: 'Instrucción que define rol, contexto, tarea, formato y criterio.', risk: 'Una pregunta vaga produce una respuesta vaga.', lvl: 2 },
    { k: 'Contexto', does: 'Información que el modelo tiene disponible para responder.', risk: 'Si falta contexto, inventa o generaliza.', lvl: 3 },
    { k: 'Validación', does: 'Revisión humana con fuente, criterio y evidencia.', risk: 'Más razonamiento no significa más verdad.', lvl: 4 },
  ]
  return (
    <>
      <Head num="05" eyebrow="Lenguaje mínimo" title="LLM, prompt, contexto y validación"
        lead="Un modelo de lenguaje no piensa como una persona. Predice texto útil a partir de patrones. Por eso la calidad depende de lo que le pedimos y de cómo validamos." />
      <ConceptLadder items={items} />
    </>
  )
}

function TokensSlide() {
  return (
    <>
      <Head num="06" eyebrow="Cómo lee la IA" title="Tokens y ventana de contexto"
        lead="Los modelos no leen páginas completas como nosotros: dividen el texto en tokens y solo pueden atender lo que entra en su ventana de contexto." />
      <div className="tokens-board up" style={st(1)}>
        <div className="token-strip">
          {['La', 'IA', 'lee', 'por', 'trozos', 'y', 'usa', 'contexto'].map((t, i) => <span className="token" key={t} style={st(i)}>{t}</span>)}
        </div>
        <div className="context-window">
          <span className="cw-title">Ventana de contexto</span>
          <div className="cw-pages">
            {Array.from({ length: 9 }).map((_, i) => <span key={i} data-state={i < 6 ? 'in' : 'out'} />)}
          </div>
          <p>Lo que queda fuera no se usa. Para documentos largos: dividir, resumir, citar y recuperar por partes.</p>
        </div>
        <div className="token-rule">
          <b>Regla práctica</b>
          <span>Más contexto ayuda, pero contexto desordenado también confunde.</span>
        </div>
      </div>
    </>
  )
}

function GenAISlide() {
  const g = W.genai
  return (
    <>
      <Head num="07" eyebrow="IA generativa" title="Cómo funciona la IA generativa"
        lead="La IA generativa produce texto, imágenes, código, audio o video siguiendo patrones aprendidos. Su salida puede ser brillante, pero siempre debe revisarse." />
      <GenAIProcess steps={g.steps} tokens={g.tokenExample} note={g.tokenNote} />
      <SourceNote fig={g} />
    </>
  )
}

function PredictiveVsGenerativeSlide() {
  const rows = [
    { k: 'IA predictiva', q: '¿Qué va a pasar?', d: 'Pronostica, clasifica y detecta riesgos usando datos históricos.', ex: 'probabilidad de atraso, costo esperado, riesgo de seguridad' },
    { k: 'IA generativa', q: '¿Qué puedo crear o explicar?', d: 'Genera contenido nuevo: texto, código, imágenes, resúmenes, alternativas.', ex: 'minuta, propuesta, one page, matriz de riesgos' },
    { k: 'IA agéntica', q: '¿Qué pasos debe ejecutar?', d: 'Planifica y usa herramientas para completar una tarea con supervisión.', ex: 'revisar documentos, crear tareas, enviar borradores, actualizar dashboard' },
  ]
  return (
    <>
      <Head num="08" eyebrow="Tipos de IA" title="Generativa, predictiva y agéntica"
        lead="No toda IA sirve para lo mismo. Elegir bien evita expectativas falsas y ayuda a convertir una demo en proceso real." />
      <div className="ai-types up" style={st(1)}>
        {rows.map((r, i) => (
          <div className="ai-type" key={r.k} style={st(i + 1)}>
            <span className="ai-type-q">{r.q}</span>
            <h3>{r.k}</h3>
            <p>{r.d}</p>
            <em>{r.ex}</em>
          </div>
        ))}
      </div>
    </>
  )
}

function RagFineTuningSlide() {
  return (
    <>
      <Head num="09" eyebrow="Especialización" title="Fine-tuning vs RAG: dos formas de volver útil una IA"
        lead="Si quieres que la IA trabaje con tu organización, no siempre necesitas reentrenar. Muchas veces basta con darle acceso ordenado a documentos y datos mediante RAG." />
      <div className="rag-ft up" style={st(1)}>
        <div className="path-card ft">
          <span className="path-tag">Fine-tuning</span>
          <h3>La IA aprende un estilo o patrón</h3>
          <div className="path-flow"><span>Dataset curado</span><b>→</b><span>Ajuste del modelo</span><b>→</b><span>Modelo especializado</span></div>
          <p>Útil cuando necesitas comportamiento repetible, formato estable o dominio muy específico.</p>
        </div>
        <div className="path-card rag">
          <span className="path-tag">RAG</span>
          <h3>La IA consulta tu archivo antes de responder</h3>
          <div className="path-flow"><span>Pregunta</span><b>→</b><span>Búsqueda por embeddings</span><b>→</b><span>Respuesta con fuentes</span></div>
          <p>Útil para contratos, normas, manuales, actas, RFIs, especificaciones, reportes y conocimiento interno.</p>
        </div>
        <div className="embedding-line"><b>Embedding:</b> convierte texto en coordenadas semánticas para encontrar documentos aunque uses otras palabras.</div>
      </div>
    </>
  )
}

function AgentsConceptSlide() {
  return (
    <>
      <Head num="10" eyebrow="De herramienta a colaborador" title="Chatbot, asistente, agente y workflow"
        lead="El salto no es tener otra app. El salto es pasar de una conversación suelta a un flujo con entradas, herramientas, validación humana y registro." />
      <ConceptLadder items={W.concepts.items} />
      <PresenterNote>
        <b>Idea para presentar:</b> un agente sin control es riesgo. Un workflow con humano en el punto correcto es productividad con trazabilidad.
      </PresenterNote>
    </>
  )
}

function ComputeSlide() {
  return (
    <>
      <Head num="11" eyebrow="Por qué se acelera" title="El motor invisible: cómputo, datos y arquitectura"
        lead="La capacidad de los modelos crece por más cómputo, mejores datos, arquitecturas más eficientes y entrenamiento orientado a razonamiento y herramientas." />
      <div className="slide-two up" style={st(1)}>
        <Figure fig={W.compute as Fig} height={320} />
        <Insights items={[
          'La curva no es lineal: pequeñas mejoras acumuladas producen saltos visibles.',
          'Más capacidad no elimina la validación humana; sube el valor del criterio profesional.',
          'Para AEC, la pregunta no es solo “qué modelo uso”, sino “qué proceso voy a mejorar”.',
        ]} />
      </div>
    </>
  )
}

function SingularitySlide() {
  return (
    <>
      <Head num="12" eyebrow="El debate" title="Singularidad: una curva para conversar, no una fecha para vender"
        lead="La discusión importante no es adivinar el día exacto de una AGI. Es entender que las capacidades se acercan a tareas cada vez más largas, complejas y autónomas." />
      <div className="singularity-board up" style={st(1)}>
        <div className="singularity-curve" aria-hidden="true">
          <span className="human-line">referencia humana</span>
          {W.singularity.milestones.map((m: any, i: number) => (
            <div className="curve-node" key={m.t} style={{ left: `${12 + i * 25}%`, bottom: `${14 + i * 17}%` }}>
              <b>{m.t}</b>
              <small>{m.d}</small>
            </div>
          ))}
        </div>
        <div className="singularity-read">
          <b>Cómo explicarlo sin exagerar</b>
          <p>La curva representa capacidad relativa por tarea. No prueba que la IA “sea humana”; muestra que cada año más actividades entran en zona asistible o automatizable.</p>
          <p>Conclusión práctica: aprende a definir tareas, límites, validación y responsabilidad.</p>
        </div>
      </div>
    </>
  )
}

function StateSlide() {
  return (
    <>
      <Head num="13" eyebrow="El mundo hoy" title="Estado de la IA: adopción alta, escalamiento difícil"
        lead="Usar IA ya es común; convertirla en proceso medible todavía es difícil. Esa diferencia separa curiosidad de ventaja operativa." />
      <div className="grid g3 keep stat-grid up" style={st(1)}>
        {W.stateStats.items.map((it: any, i: number) => <StatCard key={i} {...it} />)}
      </div>
      <p className="src-note up" style={st(2)}><b>Fuente:</b> {W.stateStats.source}</p>
    </>
  )
}

function BenchmarksSlide() {
  return (
    <>
      <Head num="14" eyebrow="Capacidad" title="Benchmarks: la IA ya resuelve tareas que antes parecían reservadas a expertos"
        lead="Un benchmark no representa todo el trabajo real, pero muestra tendencia: los modelos avanzan rápido en código, ciencia, razonamiento y uso de herramientas." />
      <div className="slide-two up" style={st(1)}>
        <Figure fig={W.benchmarks as Fig} height={320} />
        <Insights items={[
          'No presentes el gráfico como “la IA ya es humana en todo”.',
          'Preséntalo como señal de avance: tareas difíciles se vuelven asistibles.',
          'En AEC, esto importa para revisar documentos, generar alternativas y auditar riesgos.',
        ]} />
      </div>
    </>
  )
}

const OFFICIAL_BENCHMARKS = [
  { label: 'Terminal-Bench 2.0', note: 'workflows CLI', gpt: 82.7, claude: 69.4, gemini: 68.5 },
  { label: 'GDPval', note: 'knowledge work', gpt: 84.9, claude: 80.3, gemini: 67.3 },
  { label: 'OSWorld-Verified', note: 'uso de computadora', gpt: 78.7, claude: 78.0, gemini: null },
  { label: 'GPQA Diamond', note: 'ciencia avanzada', gpt: 93.6, claude: 94.2, gemini: 94.3 },
  { label: 'HLE sin herramientas', note: 'preguntas expertas', gpt: 41.4, claude: 46.9, gemini: 44.4 },
]

function BenchmarkRow({ row }: { row: typeof OFFICIAL_BENCHMARKS[number] }) {
  const cells = [
    { k: 'GPT-5.5', v: row.gpt, c: 'blue' },
    { k: 'Claude Opus 4.7', v: row.claude, c: 'green' },
    { k: 'Gemini 3.1 Pro', v: row.gemini, c: 'purple' },
  ]
  return (
    <div className="bench-row">
      <div className="bench-label"><b>{row.label}</b><span>{row.note}</span></div>
      {cells.map((c) => (
        <div className="bench-cell" key={c.k} data-accent={c.c}>
          {c.v == null ? <span className="bench-na">s/d</span> : <><span className="bench-bar" style={{ width: `${c.v}%` }} /><b className="tnum">{c.v}%</b></>}
        </div>
      ))}
    </div>
  )
}

function FrontierBenchmarksSlide() {
  return (
    <>
      <Head num="15" eyebrow="Modelos frontera" title="La batalla real se lee por tarea, no por marca"
        lead="La comparación útil no es “qué IA es mejor”, sino qué modelo funciona mejor para código, conocimiento, uso de computadora, ciencia o razonamiento con herramientas." />
      <div className="benchmark-board up" style={st(1)}>
        <div className="bench-head"><span>Benchmark oficial</span><span>GPT-5.5</span><span>Claude</span><span>Gemini</span></div>
        {OFFICIAL_BENCHMARKS.map((row) => <BenchmarkRow row={row} key={row.label} />)}
      </div>
      <PresenterNote>
        <b>Lectura para la ponencia:</b> los datos provienen de tablas oficiales publicadas por OpenAI para GPT-5.5 y comparativos incluidos allí. Google publicó métricas propias para Gemini 3.5 Flash en I/O 2026; la regla sigue siendo validar con la tarea concreta.
      </PresenterNote>
    </>
  )
}

function PopulationSlide() {
  return (
    <>
      <Head num="16" eyebrow="Uso masivo" title="La IA generativa más usada"
        lead="La adopción no es uniforme. ChatGPT lidera el uso masivo, pero Gemini, Claude y otros modelos compiten por tareas específicas, ecosistemas y contextos profesionales." />
      <div className="up" style={st(1)}><Figure fig={W.popUsage as Fig} height={300} /></div>
    </>
  )
}

function PricingSlide() {
  return (
    <>
      <Head num="17" eyebrow="Costos" title="Cómo se paga por la IA y por qué importa"
        lead="Para un usuario individual, el costo parece una suscripción. Para una empresa, el costo real está en tokens, seguridad, integración, soporte, datos y cambio organizacional." />
      <PricingTiers tiers={W.pricing.tiers} />
      <p className="src-note up" style={st(2)}><b>Fuente:</b> {W.pricing.source}</p>
    </>
  )
}

function ToolboardSlide() {
  return (
    <>
      <Head num="18" eyebrow="Herramientas" title="Tablero de herramientas de IA por uso principal"
        lead="No gana quien abre más apps. Gana quien entiende la tarea: crear, consultar, comparar, resumir, automatizar, programar o producir evidencia." />
      <ToolBoard cats={W.toolboard.cats} />
      <p className="src-note up" style={st(2)}><b>Fuente:</b> {W.toolboard.source}</p>
    </>
  )
}

function ProductivityPersonalSlide() {
  return (
    <>
      <Head num="19" eyebrow="Productividad" title="Cuánto tiempo ahorra la IA"
        lead="La productividad no aparece por usar un chat. Aparece cuando reduces fricción en tareas concretas: redactar, revisar, analizar, buscar, comparar o programar." />
      <div className="slide-two up" style={st(1)}>
        <Figure fig={W.productivityByArea as Fig} height={290} />
        <Insights items={[
          'Los principiantes suelen capturar más mejora inicial.',
          'Los expertos capturan más valor cuando combinan criterio + iteración + validación.',
          'La productividad debe medirse por tarea, no por sensación.',
        ]} />
      </div>
    </>
  )
}

function JobsSlide() {
  return (
    <>
      <Head num="20" eyebrow="Trabajo" title="¿La IA destruye empleos? Mejor pregunta: ¿qué tareas cambia?"
        lead="El riesgo no es solo perder empleo. El riesgo inmediato es quedar fuera de los flujos donde la IA ya aumenta velocidad, criterio y calidad de salida." />
      <div className="slide-two up" style={st(1)}>
        <Figure fig={W.jobsBalance as Fig} height={300} />
        <Insights items={[
          '<b>170 M</b> empleos nuevos proyectados al 2030.',
          '<b>92 M</b> empleos desplazados o transformados.',
          'Saldo neto: <b>+78 M</b>. El cuello de botella son skills.',
          'Para AEC: la IA transforma tareas informacionales antes que obra física.',
        ]} />
      </div>
    </>
  )
}

function MarketSlide() {
  return (
    <>
      <Head num="21" eyebrow="Mercado" title="Tamaño del mercado de IA: una infraestructura económica nueva"
        lead="Las estimaciones varían, pero todas apuntan a una multiplicación fuerte en la década. Para AEC, esto significa más herramientas, más automatización y más presión competitiva." />
      <div className="slide-two up" style={st(1)}>
        <Figure fig={W.market as Fig} height={330} />
        <Insights items={[
          'No es solo software: incluye modelos, nube, chips, datos, agentes e integración.',
          'El valor se moverá hacia quien convierta IA en procesos medibles.',
          'La oportunidad AEC está en conectar IA con documentos, modelos, obra y decisiones.',
        ]} />
      </div>
    </>
  )
}

function RegionsSlide() {
  return (
    <>
      <Head num="22" eyebrow="Geografía" title="Inversión por región: LATAM debe crear, no solo consumir"
        lead="La inversión se concentra en EE. UU. y China. Para Latinoamérica, la estrategia no es competir en modelos frontera, sino construir adopción, datos, casos y capacidades." />
      <div className="up" style={st(1)}><Figure fig={W.regions as Fig} height={220} /></div>
    </>
  )
}

function AgentsRiseSlide() {
  const a = W.agentsRise
  return (
    <>
      <Head num="23" eyebrow="Lo que viene" title="Agentes: de responder a operar"
        lead="El próximo salto no es una respuesta más bonita. Es un sistema que puede planificar, usar herramientas, consultar documentos, ejecutar pasos y pedir aprobación cuando corresponde." />
      <div className="slide-two up" style={st(1)}>
        <Figure fig={a.chart as Fig} height={300} />
        <div className="grid stat-col">{a.stats.map((s: any, i: number) => <StatCard key={i} {...s} />)}</div>
      </div>
      <p className="src-note up" style={st(2)}><b>Fuente:</b> {a.source} · {a.note}</p>
    </>
  )
}

function AecGapSlide() {
  return (
    <>
      <Head num="24" eyebrow="Sector AEC" title="Potencial alto, uso todavía bajo"
        lead="Arquitectura e ingeniería son actividades altamente expuestas a IA. La brecha aparece cuando esa capacidad no se traduce en flujos de proyecto, obra, documentación y decisión." />
      <div className="up" style={st(1)}><Figure fig={W.aecGap as Fig} height={320} /></div>
    </>
  )
}

function ProductivitySlide() {
  return (
    <>
      <Head num="25" eyebrow="Construcción" title="Productividad anual comparada por sector"
        lead="La construcción ha crecido lentamente en productividad. La IA no resuelve todo, pero sí puede atacar tareas informacionales que frenan coordinación, revisión, comunicación y control." />
      <div className="slide-two up" style={st(1)}>
        <Figure fig={W.productivity as Fig} height={300} />
        <Insights items={[
          'La oportunidad no está solo en automatizar obra física.',
          'Está en mejorar decisiones antes de que el error llegue a campo.',
          'Documentos, planos, actas, RFIs, presupuestos y fotos son materia prima de IA.',
        ]} />
      </div>
    </>
  )
}

function AecApplicationsSlide() {
  const apps = [
    { t: 'Diseño y alternativas', d: 'ideación, criterios, comparaciones, narrativa técnica' },
    { t: 'Documentos y contratos', d: 'resumen, riesgos, matriz de obligaciones, consultas con fuente' },
    { t: 'BIM + IA', d: 'revisión de información, estándares, extracción y asistencia contextual' },
    { t: 'Obra y evidencia', d: 'actas, fotos, reportes, seguridad, progreso y trazabilidad' },
    { t: 'Comercial y gestión', d: 'propuestas, CRM, seguimiento, automatizaciones y dashboards' },
    { t: 'Aprendizaje verificable', d: 'cápsulas, práctica, evidencia, feedback y certificado' },
  ]
  return (
    <>
      <Head num="26" eyebrow="Aplicaciones" title="Dónde aplicar IA en AEC sin humo"
        lead="La primera implementación debe empezar donde hay información repetida, decisiones frecuentes y evidencia verificable." />
      <div className="apps-grid up" style={st(1)}>
        {apps.map((a, i) => (
          <div className="app-card" key={a.t} style={st(i + 1)}>
            <span className="app-num">{String(i + 1).padStart(2, '0')}</span>
            <h3>{a.t}</h3>
            <p>{a.d}</p>
          </div>
        ))}
      </div>
    </>
  )
}

function DataSlide() {
  return (
    <>
      <Head num="27" eyebrow="Datos" title="Sin datos no hay IA: el cuello de botella del AEC"
        lead="La construcción produce planos, actas, RFIs, fotos, presupuestos y modelos cada día. El problema es que gran parte no se reutiliza como insumo para decidir." />
      <div className="slide-two up" style={st(1)}>
        <Figure fig={W.dataBottleneck as Fig} height={300} />
        <Insights items={[
          'El dato útil tiene dueño, formato, fecha, fuente y propósito.',
          'RAG funciona mejor cuando los documentos están limpios y segmentados.',
          'La seguridad de datos debe definirse antes de subir información sensible.',
          'La IA escala cuando el dato deja evidencia y no solo respuestas sueltas.',
        ]} />
      </div>
    </>
  )
}

function SkillsSlide() {
  return (
    <>
      <Head num="28" eyebrow="Talento" title="Skills clave: hacia el profesional AI-first"
        lead="AI-first no significa reemplazar criterio humano. Significa diseñar el trabajo considerando IA desde el inicio: datos, prompts, fuentes, validación y automatización." />
      <div className="slide-two up" style={st(1)}>
        <Figure fig={W.skills as Fig} height={330} />
        <div className="skill-loop">
          <span>Problema</span><b>→</b><span>Datos</span><b>→</b><span>IA</span><b>→</b><span>Validación</span><b>→</b><span>Evidencia</span>
        </div>
      </div>
    </>
  )
}

const BARRIERS: Fig = {
  id: 'ai-barriers', type: 'bars', status: 'mixed',
  title: 'Lo que frena la adopción de IA',
  source: 'Síntesis de barreras reportadas - McKinsey State of AI 2025 · RICS 2025.',
  note: 'El acceso al modelo ya no es el problema principal: lo son criterio, datos, confianza, seguridad y continuidad.',
  data: {
    vmax: 60, unit: '%',
    items: [
      { label: 'Falta de casos de uso claros', value: 52, from: 'red', to: 'orange' },
      { label: 'Brecha de talento y skills', value: 46, from: 'orange', to: 'amber' },
      { label: 'Datos desordenados o inaccesibles', value: 43, from: 'indigo', to: 'purple' },
      { label: 'Seguridad, privacidad y gobernanza', value: 38, from: 'purple', to: 'indigo' },
      { label: 'ROI incierto o difícil de medir', value: 33, from: 'blue', to: 'indigo' },
    ],
  },
}

function BarriersSlide() {
  return (
    <>
      <Head num="29" eyebrow="Barreras" title="La barrera principal no es la tecnología: es el criterio"
        lead="Acceder a modelos potentes ya no es difícil. Lo difícil es definir el problema, dar contexto, validar, proteger datos y convertir la salida en proceso." />
      <div className="up" style={st(1)}><Figure fig={BARRIERS} height={270} /></div>
    </>
  )
}

function RadarAecodeSlide() {
  return (
    <>
      <Head num="30" eyebrow="Investigación AECODE" title="Radar AECODE 2026: adopción, barreras y oportunidades"
        lead="El reto de 3 días puede generar un radar exploratorio de adopción IA en una audiencia AEC interesada en IA. No debe presentarse como diagnóstico representativo de todo LATAM." />
      <div className="radar-plan up" style={st(1)}>
        <div className="radar-card main">
          <span className="radar-badge">Muestra autoseleccionada</span>
          <h3>+500 participantes AEC</h3>
          <p>Personas que deciden asistir a un reto gratuito de IA. Sirve para detectar señales, barreras, intención de continuidad y oportunidades B2B.</p>
        </div>
        {['Madurez IA', 'Uso actual', 'Tareas AEC', 'Barreras', 'Seguridad', 'Productividad', 'Continuidad', 'Señales B2B'].map((t, i) => (
          <div className="radar-card" key={t} style={st(i + 1)}>{t}</div>
        ))}
      </div>
    </>
  )
}

function ActionSlide() {
  const actions = [
    { t: 'Aprender fundamentos', d: 'tokens, contexto, prompts, alucinaciones, RAG, agentes' },
    { t: 'Practicar con evidencia', d: 'one page, matriz, asistente, workflow o dashboard' },
    { t: 'Medir adopción', d: 'uso, barreras, tareas, confianza, seguridad y continuidad' },
    { t: 'Escalar a Summit', d: 'casos, sponsors, comunidad y programas de AECODE' },
  ]
  return (
    <>
      <Head num="31" eyebrow="Ruta de acción" title="Del aprendizaje al sistema"
        lead="La masterclass debe cerrar con un mapa simple: aprender, practicar, evidenciar, medir y continuar hacia el AI Construction Summit." />
      <div className="action-lane up" style={st(1)}>
        {actions.map((a, i) => (
          <div className="action-step" key={a.t} style={st(i + 1)}>
            <span>{String(i + 1).padStart(2, '0')}</span>
            <h3>{a.t}</h3>
            <p>{a.d}</p>
          </div>
        ))}
      </div>
    </>
  )
}

function ClosingSlide() {
  return (
    <div className="closing">
      <img className="closing-logo up" style={st(0)} src={`${import.meta.env.BASE_URL}assets/aecode-logo-principal-fondo-blanco.png`} alt="AECODE" />
      <p className="closing-eyebrow up" style={st(1)}>AI Construction Summit · Reto IA 3 Días</p>
      <p className="bigquote-text up" style={st(2)}>
        No gana quien abre ChatGPT. <span className="hl">Gana quien convierte la IA en un sistema de trabajo.</span>
      </p>
      <div className="closing-cta up" style={st(3)}>
        <a className="btn btn-cta" href={PDF} target="_blank" rel="noopener" download><span aria-hidden="true">↓</span> Descargar informe</a>
        <a className="btn" href="https://aecode.ai/reto-ia" target="_blank" rel="noopener">Reto IA 3 Días</a>
        <a className="btn" href="mailto:apalpan@genplusdesign.com">apalpan@genplusdesign.com</a>
      </div>
      <div className="closing-brand up" style={st(4)}>AECODE · GEN+</div>
    </div>
  )
}

function ReferencesSlide() {
  return (
    <>
      <Head num="32" eyebrow="Anexo" title="Referencias"
        lead="Fuentes principales usadas para construir la masterclass. Los datos de visualización viven en JSON auditables dentro del repositorio." />
      <div className="refs-wrap up" style={st(1)}>
        <ol className="refs">
          {(sources as any[]).slice(0, 12).map((s) => (
            <li key={s.id}>
              <span><span className="ref-org">{s.org}</span>. <span className="ref-title">{s.title}</span></span>
              <span className="ref-meta">{s.type} · {s.year} {s.url && <a href={s.url} target="_blank" rel="noopener noreferrer">↗</a>}</span>
            </li>
          ))}
        </ol>
      </div>
    </>
  )
}

export const slides: SlideDef[] = [
  { id: 'cover', num: '', title: 'Portada', node: <Cover /> },
  { id: 'paradoja-aec', num: '00', title: 'La paradoja del AEC', node: <ParadoxSlide /> },
  { id: 'idea-central', num: '·', title: 'Idea central', node: <CoreIdeaSlide /> },
  { id: 'adopcion', num: '01', title: 'Adopción más rápida', node: <AdoptionSpeedSlide /> },
  { id: 'claude-fable', num: '02', title: 'Claude Fable 5', node: <FrontierSlide /> },
  { id: 'historia', num: '03', title: 'Historia de la IA', node: <HistorySlide /> },
  { id: 'fundamentos', num: '04', title: 'Conceptos clave de IA', node: <FoundationsSlide /> },
  { id: 'lenguaje', num: '05', title: 'LLM · Prompt · Contexto', node: <LanguageSlide /> },
  { id: 'tokens', num: '06', title: 'Tokens y contexto', node: <TokensSlide /> },
  { id: 'genai', num: '07', title: 'Cómo funciona la IA generativa', node: <GenAISlide /> },
  { id: 'tipos-ia', num: '08', title: 'Generativa · Predictiva · Agéntica', node: <PredictiveVsGenerativeSlide /> },
  { id: 'rag-fine-tuning', num: '09', title: 'Fine-tuning vs RAG', node: <RagFineTuningSlide /> },
  { id: 'agentes-concepto', num: '10', title: 'Asistente · Agente · Workflow', node: <AgentsConceptSlide /> },
  { id: 'computo', num: '11', title: 'Cómputo y capacidad', node: <ComputeSlide /> },
  { id: 'singularidad', num: '12', title: 'Singularidad y capacidades', node: <SingularitySlide /> },
  { id: 'estado', num: '13', title: 'Estado de la IA', node: <StateSlide /> },
  { id: 'benchmarks', num: '14', title: 'Benchmarks', node: <BenchmarksSlide /> },
  { id: 'modelos-frontera', num: '15', title: 'Modelos frontera', node: <FrontierBenchmarksSlide /> },
  { id: 'uso-masivo', num: '16', title: 'IA generativa más usada', node: <PopulationSlide /> },
  { id: 'costos', num: '17', title: 'Costos de IA', node: <PricingSlide /> },
  { id: 'herramientas', num: '18', title: 'Tablero de herramientas', node: <ToolboardSlide /> },
  { id: 'productividad-personal', num: '19', title: 'Ahorro de tiempo', node: <ProductivityPersonalSlide /> },
  { id: 'empleos', num: '20', title: 'Empleos y tareas', node: <JobsSlide /> },
  { id: 'mercado', num: '21', title: 'Mercado de IA', node: <MarketSlide /> },
  { id: 'regiones', num: '22', title: 'Inversión por región', node: <RegionsSlide /> },
  { id: 'agentes', num: '23', title: 'Lo que viene: agentes', node: <AgentsRiseSlide /> },
  { id: 'brecha-aec', num: '24', title: 'Brecha AEC', node: <AecGapSlide /> },
  { id: 'productividad-aec', num: '25', title: 'Productividad en construcción', node: <ProductivitySlide /> },
  { id: 'aplicaciones-aec', num: '26', title: 'Aplicaciones AEC', node: <AecApplicationsSlide /> },
  { id: 'datos', num: '27', title: 'Datos: cuello de botella', node: <DataSlide /> },
  { id: 'skills', num: '28', title: 'Skills AI-first', node: <SkillsSlide /> },
  { id: 'barreras', num: '29', title: 'Barreras de adopción', node: <BarriersSlide /> },
  { id: 'radar-aecode', num: '30', title: 'Radar AECODE 2026', node: <RadarAecodeSlide /> },
  { id: 'accion', num: '31', title: 'Ruta de acción', node: <ActionSlide /> },
  { id: 'cierre', num: '', title: 'Cierre', node: <ClosingSlide /> },
  { id: 'referencias', num: '32', title: 'Referencias', node: <ReferencesSlide /> },
]
