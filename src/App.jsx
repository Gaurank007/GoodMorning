import { useEffect, useRef, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'

const pick = a => a[Math.floor(Math.random() * a.length)]
const TOASTS = ['Your mom has entered the chat.','NASA has rejected your application.','Your WiFi is disappointed in you.','1 brain cell has disconnected.','Breaking news: You are still single.','Your alarm would like an apology.','A relative just forwarded this to 47 groups.']
const QUOTES = ['Wake up early, so you have more hours to do nothing.','If at first you don’t succeed, blame Mercury retrograde.','Your dreams won’t chase themselves, so let them rest too.','Never put off till tomorrow what you can put off till next month.','Drink chai until the problem feels like someone else’s.','Reply “noted” to everything and vanish.']
const PRAISE = ['You look hydrated (from very far away).','You open the fridge with real leadership.','Scientists want to study your ability to reply after 3 business days.','Sharma ji’s son has started comparing himself to you.','The moon asked for your skincare routine.','Your aura has its own Aadhaar card.','You are now legally a festival. Schools are closed in your honour.']
const LUCK = [['May your','Maggi','cook in exactly 2 minutes.'],['May your','phone charger','work at every angle.'],['May your','auto driver','agree to the meter.'],['May your','crush','type for a long time and actually send it.'],['May your','teacher','forget the surprise test.'],['May your','biscuit','survive the chai.']]
const UNHINGED = ['The sun has filed a complaint.','Your ancestors are buffering.','A pigeon now controls this website.','Sir, this is a good morning.','The chai has become self-aware.','Even the Wi-Fi left the group.','Nobody can stop the bananas.']

let ctx
function beep(notes, type = 'square') {
  try {
    ctx ||= new (window.AudioContext || window.webkitAudioContext)(); ctx.resume()
    notes.forEach((f, i) => {
      const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + i * .11
      o.type = type; o.frequency.value = f
      g.gain.setValueAtTime(.07, t); g.gain.exponentialRampToValueAtTime(.001, t + .18)
      o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + .2)
    })
  } catch {}
}

function Sun({ mood }) {
  return <svg className={'sun ' + mood} viewBox="0 0 200 200" role="img" aria-label="A sun with a face">
    <g className="rays">{Array.from({ length: 12 }, (_, i) => <rect key={i} x="93" y="2" width="14" height="34" rx="7" transform={`rotate(${i * 30} 100 100)`} />)}</g>
    <circle cx="100" cy="100" r="58" className="face" />
    <g className="ink">
      {mood === 'happy' ? <><path d="M70 88q9-12 18 0M112 88q9-12 18 0" /><path d="M76 115q24 26 48 0" /></>
       : mood === 'shock' ? <><circle cx="78" cy="87" r="9" /><circle cx="122" cy="87" r="9" /><ellipse cx="100" cy="125" rx="13" ry="17" /></>
       : <><path d="M68 78l20 16M88 78l-20 16" /><circle cx="122" cy="86" r="14" /><path d="M70 122l12 10 12-10 12 10 12-10 12 10" /></>}
    </g>
  </svg>
}

export default function App() {
  const [stage, setStage] = useState(0)
  const [chaos, setChaos] = useState(false)
  const [muted, setMuted] = useState(false)
  const [left, setLeft] = useState(false)
  const [toast, setToast] = useState('')
  const [popup, setPopup] = useState(false)
  const [out, setOut] = useState({})
  const [praise, setPraise] = useState(0)
  const [dodges, setDodges] = useState(0)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [count, setCount] = useState(null)
  const [scan, setScan] = useState(-1)
  const [name, setName] = useState('')
  const [cert, setCert] = useState('')
  const [rant, setRant] = useState(UNHINGED[0])
  const timers = useRef([])
  const sound = (n, t) => !muted && beep(n, t)
  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms))
  const say = (k, v) => setOut(o => ({ ...o, [k]: v }))

  useEffect(() => () => timers.current.forEach(clearTimeout), [])
  useEffect(() => {
    if (stage < 3 || left) return
    const id = setInterval(() => { setToast(pick(TOASTS)); later(() => setToast(''), 4000) }, chaos ? 5000 : 11000)
    return () => clearInterval(id)
  }, [stage, chaos, left])
  useEffect(() => {
    if (!chaos) return
    const id = setInterval(() => setRant(pick(UNHINGED)), 1800)
    return () => clearInterval(id)
  }, [chaos])
  useEffect(() => {
    if (count === null || count <= 0) return
    const id = setTimeout(() => { setCount(count - 1); sound([count === 1 ? 110 : 660]) }, 1000)
    return () => clearTimeout(id)
  }, [count])
  useEffect(() => {
    if (scan < 0 || scan >= 100) return
    const id = setTimeout(() => setScan(s => s + 4), 110)
    return () => clearTimeout(id)
  }, [scan])
  useEffect(() => {
    const esc = e => e.key === 'Escape' && (setPopup(false), setChaos(false))
    addEventListener('keydown', esc); return () => removeEventListener('keydown', esc)
  }, [])

  const open = () => {
    sound([262, 330, 392, 523, 392, 523, 659, 784]); setStage(1); window.scrollTo(0, 0)
    later(() => { setStage(2); sound([200, 150, 90], 'sawtooth') }, 2600)
    later(() => { setStage(3); later(() => setPopup(true), 3500) }, 5400)
  }
  const rich = () => {
    say('rich', 'Contacting the money department…'); sound([500, 600, 700])
    later(() => say('rich', 'Convincing your bank to be nice…'), 1100)
    later(() => { say('rich', 'YOUR BALANCE: ₹0.00. STAY HUMBLE.'); sound([300, 200, 100], 'sawtooth') }, 2400)
  }
  const luck = () => { const l = pick(LUCK); say('luck', `${l[0]} ${l[1]} ${l[2]}`); sound([784, 988, 1175], 'sine') }
  const dodge = e => {
    if (e.pointerType !== 'mouse' || dodges >= 3) return
    setPos([{ x: 120, y: -40 }, { x: -110, y: 30 }, { x: 60, y: 60 }][dodges]); setDodges(dodges + 1); sound([900, 1300], 'sine')
  }
  const goodbye = () => { setLeft(true); setChaos(false); setPopup(false); setToast('') }

  const makeCert = () => {
    const c = document.createElement('canvas'); c.width = 1200; c.height = 850
    const g = c.getContext('2d')
    g.fillStyle = '#ffd21f'; g.fillRect(0, 0, 1200, 850)
    g.strokeStyle = '#1d1447'; g.lineWidth = 28; g.strokeRect(36, 36, 1128, 778)
    g.fillStyle = '#1d1447'; g.textAlign = 'center'
    const line = (t, y, s) => { g.font = `900 ${s}px "Arial Rounded MT Bold", system-ui, sans-serif`; g.fillText(t, 600, y, 1040) }
    line('CERTIFICATE OF GOOD MORNING', 160, 62); line('This proudly confirms that', 270, 34)
    line(name.trim() || 'Anonymous Legend', 385, 90); line('successfully woke up.', 470, 48)
    line('No further achievements were detected.', 545, 34); line('Signed, The Sun (under protest)', 730, 34)
    g.translate(960, 640); g.rotate(-.25); g.strokeStyle = g.fillStyle = '#e0115f'; g.lineWidth = 10
    g.strokeRect(-145, -55, 290, 110); g.font = '900 46px system-ui'; g.fillText('BARELY', 0, 16)
    setCert(c.toDataURL('image/png')); sound([523, 659, 784, 1047])
  }

  if (left) return <main className="bye"><Sun mood="shock" /><h1>Fine. Go.</h1>
    <p>You are free. You can close this tab now. The sun will pretend it isn’t hurt.</p>
    <button onClick={() => { setLeft(false); setDodges(0); setPos({ x: 0, y: 0 }) }}>I miss the chaos</button></main>

  return <div className={`app s${stage} ${chaos ? 'chaos' : ''}`}>
    <button className="mute" onClick={() => setMuted(!muted)} aria-label={muted ? 'Unmute sounds' : 'Mute sounds'}>{muted ? <VolumeX /> : <Volume2 />}</button>
    {chaos && <><div className="rain" aria-hidden="true">{Array.from({ length: 28 }, (_, i) =>
      <span key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `-${(i * .53) % 4}s`, animationDuration: `${2.5 + i % 4 * .6}s` }}>{['🍌','🤡','🔥','🐔','☕','💀','🥭'][i % 7]}</span>)}</div>
      <button className="restore" onClick={() => setChaos(false)}>Restore normal mode</button></>}

    <header>
      <i className="cloud a" /><i className="cloud b" />
      <Sun mood={chaos ? 'mad' : stage ? 'shock' : 'happy'} />
      {chaos && <h2 className="why">WHY DID YOU DO THIS?<small>{rant}</small></h2>}
      {stage === 0 && <><h1>GOOD MORNING, LEGEND ☀️</h1><p>Wishing you a day full of happiness, peace and prosperity.</p>
        <button className="big" onClick={open}>OPEN YOUR GOOD MORNING GIFT 🎁</button></>}
      {stage === 1 && <h1 className="slam" aria-live="assertive">CONGRATULATIONS. YOU HAVE BEEN SELECTED.</h1>}
      {stage === 2 && <h1 className="slam" aria-live="assertive">SELECTED FOR WHAT? NOTHING. GO DRINK WATER.</h1>}
      {stage === 3 && <><h1>GO DRINK WATER 🚰</h1><p>Then scroll down. We have made your morning worse in several ways.</p></>}
    </header>

    {stage === 3 && <main>
      <section className="talk shake">
        <h2>Tell us how you feel</h2>
        <div className="row">
          <button onClick={() => { say('day', 'ARE YOU SURE? YOUR SEARCH HISTORY SAYS OTHERWISE.'); sound([220, 180]) }}>I AM HAVING A GREAT DAY</button>
          <button onClick={rich}>MAKE ME RICH 💰</button>
          <button onClick={luck}>SEND ME GOOD LUCK 🍀</button>
          <button className="runner" style={{ transform: `translate(${pos.x}px,${pos.y}px)` }} onPointerEnter={dodge} onClick={goodbye}>{dodges >= 3 ? 'OK, click me. I’m tired.' : 'I WANT TO LEAVE'}</button>
        </div>
        <div aria-live="polite">{['day', 'rich', 'luck'].map(k => out[k] && <p className="answer" key={k}>{out[k]}</p>)}</div>
        <button className="link" onClick={goodbye}>Exit for real, no games</button>
      </section>

      <section className="advice">
        <h2>Wisdom you should ignore</h2>
        <blockquote aria-live="polite">{out.q || 'Press the button. Lower your expectations first.'}</blockquote>
        <button onClick={() => { say('q', pick(QUOTES.filter(q => q !== out.q))); sound([440, 550]) }}>Motivate me badly</button>
        <button onClick={() => { setPraise(praise + 1); sound([400 + praise * 80, 600 + praise * 80], 'sine') }}>{praise ? 'More. I deserve it' : 'Compliment me'}</button>
        {praise > 0 && <p className="praise" style={{ fontSize: `${Math.min(1.1 + praise * .18, 2.4)}rem` }}>{PRAISE[Math.min(praise, PRAISE.length) - 1]}</p>}
      </section>

      <section className="weather">
        <div className="storm" aria-hidden="true">🛌</div>
        <h2>100% chance of procrastination</h2>
        <p>Heavy scrolling through the afternoon, with sudden “I’ll do it tomorrow” after sunset. Carry a blanket.</p>
      </section>

      <section className="lab shake">
        <h2>Countdown to absolutely nothing</h2>
        <div className="digits" aria-live="polite">{count === null ? 10 : count || 'NOTHING.'}</div>
        <button onClick={() => setCount(10)}>{count === 0 ? 'Experience it again' : 'Start the countdown'}</button>
        <h2>Motivation scanner</h2>
        <div className="bar"><div style={{ width: `${Math.max(scan, 0)}%` }} /></div>
        <p aria-live="polite">{scan < 0 ? 'Please hold your face near the screen. It won’t help.' : scan < 40 ? 'Checking under the bed…' : scan < 70 ? 'Searching your gym bag (still has the tag)…' : scan < 100 ? 'Asking your mother…' : 'MOTIVATION: NOT FOUND.'}</p>
        <button onClick={() => { setScan(0); sound([700, 500, 700]) }}>Scan my motivation</button>
      </section>

      <section className="paper">
        <h2>Claim your certificate</h2>
        <input value={name} maxLength={28} onChange={e => setName(e.target.value)} placeholder="Your name, legend" aria-label="Your name" />
        <button onClick={makeCert}>Certify me</button>
        {cert && <><img src={cert} alt={`Good morning certificate for ${name || 'Anonymous Legend'}`} />
          <a href={cert} download="good-morning-certificate.png">Download certificate</a>
          <p>If download does nothing, press and hold (or right-click) the picture to save it.</p></>}
      </section>

      <section className="danger">
        <h2>Do not press this</h2>
        <button className="big" onClick={() => { setChaos(true); sound([100, 900, 100, 900, 100, 900], 'sawtooth'); window.scrollTo(0, 0) }}>ACTIVATE MAXIMUM CHAOS</button>
      </section>
    </main>}

    {toast && <div className="toast" role="status">{toast}</div>}
    {popup && <div className="veil"><div className="popup" role="dialog" aria-modal="true" aria-label="Important notice">
      <h2>Important notice</h2><p>There is no important notice. We just wanted your attention.</p>
      <button autoFocus onClick={() => { setPopup(false); sound([350, 250]) }}>Wow. Thanks.</button></div></div>}
  </div>
}
