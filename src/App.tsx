import { useEffect, useMemo, useState, type ReactNode } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  CalendarDays,
  Check,
  ChevronRight,
  CircleHelp,
  Clock3,
  CreditCard,
  Headphones,
  Home,
  IndianRupee,
  LayoutDashboard,
  Luggage,
  MapPin,
  Menu,
  MessageCircle,
  Minus,
  Navigation,
  PackageCheck,
  Phone,
  Plane,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Train,
  Truck,
  Upload,
  User,
  Users,
  WalletCards,
  X,
} from 'lucide-react'

type Screen =
  | 'splash'
  | 'welcome'
  | 'login'
  | 'signup'
  | 'forgot'
  | 'home'
  | 'bookings'
  | 'tracking'
  | 'profile'
  | 'notifications'
  | 'booking'
  | 'payment'
  | 'confirmed'
  | 'details'
  | 'admin'

const serviceTypes = [
  { icon: Plane, label: 'Airport', tint: 'blue' },
  { icon: Train, label: 'Railway', tint: 'teal' },
  { icon: Home, label: 'Relocation', tint: 'violet' },
  { icon: Truck, label: 'Intercity', tint: 'orange' },
]

const statusSteps = ['Booked', 'Picked up', 'In transit', 'Out for delivery', 'Delivered']

function Logo({ light = false }: { light?: boolean }) {
  return (
    <div className={`brand ${light ? 'brand-light' : ''}`}>
      <span className="brand-mark"><Luggage size={22} strokeWidth={2.4} /><span className="brand-wing" /></span>
      <span>FlyEase</span>
    </div>
  )
}

function Button({
  children,
  onClick,
  variant = 'primary',
  className = '',
  type = 'button',
  disabled = false,
}: {
  children: ReactNode
  onClick?: () => void
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  className?: string
  type?: 'button' | 'submit'
  disabled?: boolean
}) {
  return <button type={type} disabled={disabled} onClick={onClick} className={`btn btn-${variant} ${className}`}>{children}</button>
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
  icon,
}: {
  label: string
  value?: string
  onChange?: (value: string) => void
  placeholder?: string
  type?: string
  icon?: ReactNode
}) {
  return (
    <label className="field">
      <span>{label}</span>
      <div className="input-wrap">{icon}<input type={type} value={value} onChange={(e) => onChange?.(e.target.value)} placeholder={placeholder} /></div>
    </label>
  )
}

function SelectField({ label, value, options, onChange }: { label: string; value: string; options: string[]; onChange?: (value: string) => void }) {
  return (
    <label className="field">
      <span>{label}</span>
      <select value={value} onChange={(e) => onChange?.(e.target.value)}>{options.map((option) => <option key={option}>{option}</option>)}</select>
    </label>
  )
}

function TopBar({ title, onBack, onBell, action }: { title?: string; onBack?: () => void; onBell?: () => void; action?: ReactNode }) {
  return (
    <header className="topbar">
      {onBack ? <button className="icon-btn" onClick={onBack} aria-label="Go back"><ArrowLeft size={21} /></button> : <Logo />}
      {title && <strong className="topbar-title">{title}</strong>}
      {action || (onBell ? <button className="icon-btn notification-btn" onClick={onBell} aria-label="Notifications"><Bell size={20} /><i /></button> : <span className="topbar-spacer" />)}
    </header>
  )
}

function Splash() {
  return <div className="splash"><div className="splash-logo"><Logo light /><p>Your luggage. Our journey.</p></div><span className="loader" /></div>
}

function Welcome({ onStart, onLogin }: { onStart: () => void; onLogin: () => void }) {
  return (
    <div className="welcome">
      <div className="welcome-top"><Logo /><button className="text-btn" onClick={onLogin}>Sign in</button></div>
      <div className="hero-visual" aria-hidden="true">
        <div className="route route-one" /><div className="route route-two" />
        <span className="cloud cloud-one" /><span className="cloud cloud-two" />
        <div className="hero-bag"><Luggage size={86} strokeWidth={1.35} /><span className="bag-check"><Check size={17} /></span></div>
        <div className="hero-plane"><Plane size={27} fill="currentColor" /></div>
        <span className="pin pin-a"><MapPin size={19} fill="currentColor" /></span>
        <span className="pin pin-b"><MapPin size={19} fill="currentColor" /></span>
      </div>
      <div className="welcome-copy">
        <span className="eyebrow"><Sparkles size={14} /> Travel lighter</span>
        <h1>Your bags, delivered.<br /><em>Right on time.</em></h1>
        <p>Safe, trackable luggage delivery between airports, hotels, stations and homes.</p>
        <Button onClick={onStart} className="full">Get started <ArrowRight size={18} /></Button>
        <div className="trust-row"><span><ShieldCheck size={17} /> Secure handling</span><span><Navigation size={17} /> Live updates</span></div>
      </div>
    </div>
  )
}

function AuthScreen({ mode, go, onDone }: { mode: 'login' | 'signup' | 'forgot'; go: (screen: Screen) => void; onDone: () => void }) {
  const isLogin = mode === 'login'
  const isForgot = mode === 'forgot'
  return (
    <div className="auth-screen">
      <TopBar onBack={() => go('welcome')} />
      <div className="auth-icon">{isForgot ? <ShieldCheck size={32} /> : <User size={32} />}</div>
      <h1>{isForgot ? 'Reset password' : isLogin ? 'Welcome back' : 'Create your account'}</h1>
      <p>{isForgot ? 'Enter your mobile number and we’ll send a demo reset code.' : isLogin ? 'Sign in to continue your journey.' : 'Start moving luggage the easier way.'}</p>
      <div className="form-stack">
        {!isForgot && !isLogin && <Field label="Full name" placeholder="e.g. Aarav Mehta" />}
        <Field label={isForgot ? 'Mobile number' : 'Email or mobile'} placeholder={isForgot ? '+91 98765 43210' : 'aarav@example.com'} />
        {!isForgot && <Field label="Password" type="password" placeholder="Enter any demo password" />}
        {isLogin && <button className="forgot-link" onClick={() => go('forgot')}>Forgot password?</button>}
        <Button onClick={onDone} className="full">{isForgot ? 'Send demo code' : isLogin ? 'Sign in' : 'Create account'} <ArrowRight size={18} /></Button>
        {!isForgot && <div className="auth-switch">{isLogin ? 'New to FlyEase?' : 'Already have an account?'} <button onClick={() => go(isLogin ? 'signup' : 'login')}>{isLogin ? 'Create account' : 'Sign in'}</button></div>}
        {isForgot && <div className="demo-note">Prototype only — no real message will be sent.</div>}
      </div>
    </div>
  )
}

function HomeScreen({ go }: { go: (screen: Screen) => void }) {
  return (
    <>
      <TopBar onBell={() => go('notifications')} action={<button className="avatar" onClick={() => go('profile')}>AM</button>} />
      <main className="screen home-screen">
        <div className="greeting"><div><span>Good morning</span><h1>Where are your bags going?</h1></div><span className="weather">28° Mumbai</span></div>
        <section className="booking-hero">
          <div className="booking-hero-title"><span><Luggage size={18} /></span><div><strong>Book a luggage pickup</strong><small>Doorstep pickup. Zero hassle.</small></div></div>
          <div className="route-inputs">
            <div><span className="dot dot-pickup" /><button onClick={() => go('booking')}>Pickup location <strong>Mumbai Airport, T2</strong></button></div>
            <span className="route-line" />
            <div><span className="dot dot-drop" /><button onClick={() => go('booking')}>Destination <strong>Taj Lands End, Bandra</strong></button></div>
          </div>
          <Button onClick={() => go('booking')} className="full">Check price & book <ArrowRight size={18} /></Button>
        </section>
        <div className="section-head"><h2>Quick services</h2><button>View all</button></div>
        <div className="services">{serviceTypes.map(({ icon: Icon, label, tint }) => <button key={label} className="service" onClick={() => go('booking')}><span className={`service-icon ${tint}`}><Icon size={22} /></span><small>{label}</small></button>)}</div>
        <div className="section-head"><h2>Active journey</h2><button onClick={() => go('bookings')}>See all</button></div>
        <button className="active-card" onClick={() => go('tracking')}>
          <div className="active-top"><div><span className="status-pill"><i /> In transit</span><strong>FE-2408-3712</strong></div><div className="eta"><small>Arriving by</small><strong>6:30 PM</strong></div></div>
          <div className="mini-route"><span><MapPin size={15} /> Mumbai T2</span><i /><span><MapPin size={15} /> Bandra West</span></div>
          <div className="progress"><i /></div><div className="progress-label"><span>Picked up</span><span>12 km away</span></div>
        </button>
        <div className="offer-card"><div><span>FIRST JOURNEY</span><strong>Get 20% off</strong><p>Use code <b>FLY20</b> on your first booking.</p></div><div className="offer-art"><Luggage size={42} /><Plane size={28} /></div></div>
        <div className="section-head recent-head"><h2>Recent bookings</h2><button onClick={() => go('bookings')}>View all</button></div>
        <BookingRow onClick={() => go('details')} />
      </main>
    </>
  )
}

function BookingRow({ onClick, cancelled = false }: { onClick: () => void; cancelled?: boolean }) {
  return (
    <button className="booking-row" onClick={onClick}>
      <span className={`booking-icon ${cancelled ? 'cancelled' : ''}`}>{cancelled ? <X size={20} /> : <PackageCheck size={20} />}</span>
      <span className="booking-main"><strong>Mumbai Airport → Bandra</strong><small>{cancelled ? 'Cancelled · 18 Jul' : 'Delivered · 12 Aug 2025'}</small></span>
      <span className="booking-price">{cancelled ? '₹0' : '₹1,248'}<ChevronRight size={17} /></span>
    </button>
  )
}

type BookingData = {
  pickup: string
  pickupType: string
  pickupDate: string
  pickupTime: string
  destination: string
  city: string
  deliveryDate: string
  deliveryTime: string
  bags: number
  bagType: string
  weight: number
  handling: boolean
  name: string
  phone: string
  pickupContact: string
  deliveryContact: string
  instructions: string
}

const initialBooking: BookingData = {
  pickup: 'Mumbai Airport, Terminal 2',
  pickupType: 'Airport',
  pickupDate: '2025-08-24',
  pickupTime: '10:00 AM – 12:00 PM',
  destination: 'Taj Lands End, Bandstand',
  city: 'Mumbai',
  deliveryDate: '2025-08-24',
  deliveryTime: '4:00 PM – 6:00 PM',
  bags: 2,
  bagType: 'Suitcase',
  weight: 15,
  handling: false,
  name: 'Aarav Mehta',
  phone: '+91 98765 43210',
  pickupContact: 'Self',
  deliveryContact: 'Riya · +91 98200 11223',
  instructions: '',
}

function StepHeader({ step }: { step: number }) {
  return <div className="step-header"><span>STEP {step} OF 6</span><strong>{Math.round((step / 6) * 100)}% complete</strong><div>{[1, 2, 3, 4, 5, 6].map((n) => <i key={n} className={n <= step ? 'done' : ''} />)}</div></div>
}

function BookingFlow({ go }: { go: (screen: Screen) => void }) {
  const [step, setStep] = useState(1)
  const [data, setData] = useState(initialBooking)
  const update = <K extends keyof BookingData>(key: K, value: BookingData[K]) => setData((old) => ({ ...old, [key]: value }))
  const price = useMemo(() => {
    const base = 299
    const bags = data.bags * 140
    const weight = Math.max(0, data.weight * data.bags - 20) * 12
    const distance = 390
    const handling = data.handling ? 150 : 0
    const subtotal = base + bags + weight + distance + handling
    return { base, bags, weight, distance, handling, tax: Math.round(subtotal * 0.18), total: Math.round(subtotal * 1.18) }
  }, [data])
  const titles = ['Pickup details', 'Delivery details', 'Tell us about your bags', 'Contact information', 'Your demo estimate', 'Review your booking']
  return (
    <div className="flow">
      <TopBar title={titles[step - 1]} onBack={() => step === 1 ? go('home') : setStep(step - 1)} action={<button className="text-btn" onClick={() => go('home')}>Save & exit</button>} />
      <StepHeader step={step} />
      <main className="flow-body">
        {step === 1 && <>
          <p className="intro">Where should we collect your luggage?</p>
          <Field label="Pickup address" value={data.pickup} onChange={(v) => update('pickup', v)} icon={<MapPin size={18} />} />
          <SelectField label="Location type" value={data.pickupType} options={['Airport', 'Hotel', 'Home', 'Railway station', 'Other']} onChange={(v) => update('pickupType', v)} />
          <div className="two-col"><Field label="Pickup date" type="date" value={data.pickupDate} onChange={(v) => update('pickupDate', v)} /><SelectField label="Time slot" value={data.pickupTime} options={['8:00 AM – 10:00 AM', '10:00 AM – 12:00 PM', '2:00 PM – 4:00 PM']} onChange={(v) => update('pickupTime', v)} /></div>
          <div className="info-card"><Clock3 size={19} /><div><strong>Flexible pickup</strong><p>Your courier will call 15 minutes before arrival.</p></div></div>
        </>}
        {step === 2 && <>
          <p className="intro">Where should we deliver your luggage?</p>
          <Field label="Destination address" value={data.destination} onChange={(v) => update('destination', v)} icon={<MapPin size={18} />} />
          <Field label="Destination city" value={data.city} onChange={(v) => update('city', v)} />
          <div className="two-col"><Field label="Delivery date" type="date" value={data.deliveryDate} onChange={(v) => update('deliveryDate', v)} /><SelectField label="Preferred time" value={data.deliveryTime} options={['12:00 PM – 2:00 PM', '4:00 PM – 6:00 PM', '6:00 PM – 8:00 PM']} onChange={(v) => update('deliveryTime', v)} /></div>
          <div className="route-summary"><div><span className="dot dot-pickup" /><b>{data.pickup}</b></div><i /><div><span className="dot dot-drop" /><b>{data.destination}, {data.city}</b></div><strong>24 km · Same day delivery</strong></div>
        </>}
        {step === 3 && <>
          <p className="intro">Add luggage details for an accurate price.</p>
          <div className="counter-card"><div><strong>Number of bags</strong><small>Up to 8 bags per booking</small></div><div><button onClick={() => update('bags', Math.max(1, data.bags - 1))}><Minus size={17} /></button><b>{data.bags}</b><button onClick={() => update('bags', Math.min(8, data.bags + 1))}><Plus size={17} /></button></div></div>
          <SelectField label="Bag type" value={data.bagType} options={['Suitcase', 'Duffel bag', 'Backpack', 'Carton / box', 'Mixed']} onChange={(v) => update('bagType', v)} />
          <label className="field"><span>Weight per bag: <b>{data.weight} kg</b></span><input className="range" type="range" min="5" max="30" value={data.weight} onChange={(e) => update('weight', Number(e.target.value))} /><div className="range-label"><small>5 kg</small><small>30 kg</small></div></label>
          <label className={`handling-card ${data.handling ? 'selected' : ''}`}><input type="checkbox" checked={data.handling} onChange={(e) => update('handling', e.target.checked)} /><span><ShieldCheck size={21} /></span><div><strong>Special handling</strong><small>Fragile, delicate or priority luggage · +₹150</small></div><i>{data.handling && <Check size={14} />}</i></label>
          <button className="upload-card"><Upload size={23} /><span><strong>Add luggage photo</strong><small>Optional · JPG or PNG</small></span></button>
        </>}
        {step === 4 && <>
          <p className="intro">Who can we contact during this journey?</p>
          <Field label="Customer name" value={data.name} onChange={(v) => update('name', v)} />
          <Field label="Phone number" value={data.phone} onChange={(v) => update('phone', v)} />
          <div className="two-col"><Field label="Pickup contact" value={data.pickupContact} onChange={(v) => update('pickupContact', v)} /><Field label="Delivery contact" value={data.deliveryContact} onChange={(v) => update('deliveryContact', v)} /></div>
          <label className="field"><span>Special instructions</span><textarea value={data.instructions} onChange={(e) => update('instructions', e.target.value)} placeholder="Landmark, gate number, access notes…" /></label>
          <div className="info-card"><ShieldCheck size={19} /><div><strong>Your privacy matters</strong><p>Contact details are shared only with the assigned courier.</p></div></div>
        </>}
        {step === 5 && <PriceEstimate price={price} data={data} />}
        {step === 6 && <ReviewBooking data={data} price={price} />}
      </main>
      <footer className="flow-footer">
        {step > 1 && <Button variant="secondary" onClick={() => setStep(step - 1)}>Back</Button>}
        <Button className="grow" onClick={() => step < 6 ? setStep(step + 1) : go('payment')}>{step === 5 ? 'Review booking' : step === 6 ? 'Continue to payment' : 'Continue'} <ArrowRight size={18} /></Button>
      </footer>
    </div>
  )
}

function PriceEstimate({ price, data }: { price: ReturnType<typeof calculateDummy>; data: BookingData }) {
  return <><div className="estimate-total"><small>DEMO ESTIMATED TOTAL</small><strong>₹{price.total.toLocaleString('en-IN')}</strong><span>for {data.bags} bags · 24 km</span></div><div className="price-card"><h3>Price breakdown</h3><PriceLine label="Base fare" value={price.base} /><PriceLine label={`${data.bags} bags × ₹140`} value={price.bags} /><PriceLine label="Weight charge" value={price.weight} /><PriceLine label="Distance charge (24 km)" value={price.distance} />{price.handling > 0 && <PriceLine label="Special handling" value={price.handling} />}<PriceLine label="GST (18%)" value={price.tax} /><div className="price-total"><b>Estimated total</b><b>₹{price.total.toLocaleString('en-IN')}</b></div></div><div className="demo-note"><CircleHelp size={17} /> Sample rates for this prototype. Final prices may vary after bag verification.</div></>
}

function calculateDummy() {
  return { base: 299, bags: 280, weight: 120, distance: 390, handling: 0, tax: 196, total: 1285 }
}

function PriceLine({ label, value }: { label: string; value: number }) {
  return <div className="price-line"><span>{label}</span><span>₹{value.toLocaleString('en-IN')}</span></div>
}

function ReviewBooking({ data, price }: { data: BookingData; price: ReturnType<typeof calculateDummy> }) {
  return <><div className="review-route"><div><span className="dot dot-pickup" /><div><small>PICKUP</small><strong>{data.pickup}</strong><p>{data.pickupDate} · {data.pickupTime}</p></div></div><i /><div><span className="dot dot-drop" /><div><small>DELIVERY</small><strong>{data.destination}, {data.city}</strong><p>{data.deliveryDate} · {data.deliveryTime}</p></div></div></div><div className="review-grid"><div><Luggage size={19} /><small>Luggage</small><strong>{data.bags} {data.bagType}s</strong></div><div><IndianRupee size={19} /><small>Estimate</small><strong>₹{price.total.toLocaleString('en-IN')}</strong></div><div><User size={19} /><small>Contact</small><strong>{data.name}</strong></div><div><CalendarDays size={19} /><small>Delivery</small><strong>Same day</strong></div></div><div className="info-card"><Check size={19} /><div><strong>Ready to go</strong><p>You can review the final details once more before mock payment.</p></div></div></>
}

function PaymentScreen({ go }: { go: (screen: Screen) => void }) {
  const [method, setMethod] = useState('UPI')
  const [processing, setProcessing] = useState(false)
  const [failed, setFailed] = useState(false)
  const pay = () => { setProcessing(true); setFailed(false); window.setTimeout(() => { setProcessing(false); go('confirmed') }, 900) }
  return (
    <div className="flow">
      <TopBar title="Mock payment" onBack={() => go('booking')} />
      <main className="flow-body">
        <div className="payment-banner"><ShieldCheck size={20} /><span><strong>Demo checkout</strong><small>No real money or credentials are used.</small></span></div>
        <div className="amount-card"><span>Total to simulate</span><strong>₹1,285</strong><small>Booking FE-2408-3712</small></div>
        <h3 className="group-title">Choose payment method</h3>
        {[
          { name: 'UPI', detail: 'Google Pay, PhonePe, BHIM', icon: WalletCards },
          { name: 'Card', detail: 'Credit or debit card', icon: CreditCard },
          { name: 'Cash on delivery', detail: 'Pay at pickup · enabled', icon: IndianRupee },
          { name: 'Demo payment', detail: 'Instant prototype payment', icon: Sparkles },
        ].map(({ name, detail, icon: Icon }) => <button className={`payment-method ${method === name ? 'selected' : ''}`} onClick={() => setMethod(name)} key={name}><span><Icon size={20} /></span><div><strong>{name}</strong><small>{detail}</small></div><i>{method === name && <Check size={14} />}</i></button>)}
        {method === 'Card' && <div className="card-fields"><Field label="Demo card number" value="4242 4242 4242 4242" /><div className="two-col"><Field label="Expiry" value="12/28" /><Field label="CVV" value="123" /></div></div>}
        {failed && <div className="error-note">Demo payment declined. Choose another method or try again.</div>}
        <button className="simulate-fail" onClick={() => setFailed(true)}>Simulate unsuccessful payment</button>
      </main>
      <footer className="flow-footer"><Button onClick={pay} className="full" disabled={processing}>{processing ? 'Simulating payment…' : `Pay ₹1,285 with ${method}`} {!processing && <ArrowRight size={18} />}</Button></footer>
    </div>
  )
}

function Confirmed({ go }: { go: (screen: Screen) => void }) {
  return <div className="confirmed"><div className="success-orbit"><span><Check size={37} /></span><i /><i /></div><span className="eyebrow">BOOKING CONFIRMED</span><h1>Your luggage journey is booked!</h1><p>We’ll notify you when your courier is on the way.</p><div className="ticket"><div className="ticket-head"><span>Booking ID</span><strong>FE-2408-3712</strong></div><div className="ticket-route"><div><i className="dot dot-pickup" /><span><small>PICKUP</small><strong>Mumbai Airport, T2</strong></span></div><b /><div><i className="dot dot-drop" /><span><small>DELIVERY</small><strong>Taj Lands End, Bandra</strong></span></div></div><div className="ticket-meta"><span><small>BAGS</small><strong>2 suitcases</strong></span><span><small>PAID</small><strong>₹1,285</strong></span><span><small>EST. DELIVERY</small><strong>Today, 6:30 PM</strong></span></div></div><Button className="full" onClick={() => go('tracking')}><Navigation size={18} /> Track shipment</Button><Button variant="ghost" onClick={() => go('home')}>Back to home</Button></div>
}

function TrackingScreen({ go }: { go: (screen: Screen) => void }) {
  const [status, setStatus] = useState(2)
  return (
    <div className="tracking-screen">
      <div className="map">
        <div className="map-grid" /><span className="road r1" /><span className="road r2" /><span className="road r3" />
        <button className="map-back" onClick={() => go('home')}><ArrowLeft size={21} /></button>
        <span className="simulation-label">SIMULATED LIVE TRACKING</span>
        <div className="map-pin start"><MapPin size={20} fill="currentColor" /></div><div className="map-pin end"><MapPin size={21} fill="currentColor" /></div>
        <svg className="route-svg" viewBox="0 0 390 390" preserveAspectRatio="none"><path d="M 76 78 C 94 138, 55 195, 142 226 S 245 192, 304 305" /><path className="route-done" d="M 76 78 C 94 138, 55 195, 142 226 S 245 192, 304 305" /></svg>
        <div className="courier-marker"><Truck size={18} /></div>
        <button className="recenter"><Navigation size={18} /></button>
      </div>
      <div className="tracking-sheet">
        <div className="sheet-handle" />
        <div className="tracking-title"><div><span className="status-pill"><i /> {statusSteps[status]}</span><h2>Arriving by 6:30 PM</h2><p>Courier is 12 km away · Updated just now</p></div><button className="icon-btn" onClick={() => go('notifications')}><Bell size={19} /></button></div>
        <div className="timeline">{statusSteps.map((label, index) => <button key={label} onClick={() => setStatus(index)} className={index <= status ? 'active' : ''}><i>{index < status ? <Check size={12} /> : index + 1}</i><span>{label}</span></button>)}</div>
        <div className="courier-card"><span className="courier-avatar">RK</span><div><small>YOUR COURIER</small><strong>Rahul Kumar</strong><span><ShieldCheck size={13} /> Verified partner · 4.9</span></div><button onClick={() => alert('Demo call started')}><Phone size={19} /></button><button><MessageCircle size={19} /></button></div>
        <div className="sim-controls"><small>Prototype controls</small><button onClick={() => setStatus(Math.min(4, status + 1))}>Advance status <ChevronRight size={15} /></button></div>
      </div>
    </div>
  )
}

function BookingsScreen({ go }: { go: (screen: Screen) => void }) {
  const [tab, setTab] = useState('Active')
  return <><TopBar title="My bookings" onBell={() => go('notifications')} /><main className="screen"><div className="tabs">{['Upcoming', 'Active', 'Completed', 'Cancelled'].map((item) => <button className={tab === item ? 'active' : ''} onClick={() => setTab(item)} key={item}>{item}</button>)}</div>{tab === 'Active' && <div className="booking-feature"><div className="booking-feature-head"><span className="status-pill"><i /> In transit</span><small>FE-2408-3712</small></div><div className="booking-route-line"><span><i className="dot dot-pickup" /><b>Mumbai Airport, T2</b><small>Today, 10:30 AM</small></span><em /><span><i className="dot dot-drop" /><b>Taj Lands End, Bandra</b><small>Est. today, 6:30 PM</small></span></div><div className="booking-feature-foot"><span><Luggage size={16} /> 2 bags</span><strong>₹1,285</strong></div><div className="button-row"><Button variant="secondary" onClick={() => go('details')}>View details</Button><Button onClick={() => go('tracking')}><Navigation size={16} /> Track live</Button></div></div>}{tab === 'Upcoming' && <EmptyBooking icon={<CalendarDays size={29} />} title="No upcoming pickups" text="Your scheduled bookings will appear here." action={() => go('booking')} />}{tab === 'Completed' && <div className="booking-list"><BookingRow onClick={() => go('details')} /><BookingRow onClick={() => go('details')} /></div>}{tab === 'Cancelled' && <BookingRow cancelled onClick={() => go('details')} />}</main></>
}

function EmptyBooking({ icon, title, text, action }: { icon: ReactNode; title: string; text: string; action: () => void }) {
  return <div className="empty-state"><span>{icon}</span><h3>{title}</h3><p>{text}</p><Button onClick={action}>Book a pickup</Button></div>
}

function BookingDetails({ go }: { go: (screen: Screen) => void }) {
  return <div className="flow"><TopBar title="Booking details" onBack={() => go('bookings')} action={<button className="icon-btn"><Menu size={19} /></button>} /><main className="flow-body details-body"><div className="detail-status"><div><span className="status-pill"><i /> In transit</span><h2>FE-2408-3712</h2><p>Booked on 24 Aug 2025, 9:42 AM</p></div><PackageCheck size={38} /></div><div className="review-route compact"><div><span className="dot dot-pickup" /><div><small>PICKUP</small><strong>Mumbai Airport, Terminal 2</strong><p>Today · 10:00 AM – 12:00 PM</p></div></div><i /><div><span className="dot dot-drop" /><div><small>DELIVERY</small><strong>Taj Lands End, Bandra</strong><p>Today · 4:00 PM – 6:00 PM</p></div></div></div><section className="detail-section"><h3>Luggage details</h3><div className="detail-lines"><span><small>Items</small><b>2 suitcases</b></span><span><small>Weight</small><b>15 kg each</b></span><span><small>Handling</small><b>Standard</b></span></div></section><section className="detail-section"><h3>Shipment timeline</h3><div className="vertical-timeline">{statusSteps.map((s, i) => <div className={i <= 2 ? 'done' : ''} key={s}><i>{i < 2 ? <Check size={12} /> : i + 1}</i><span><b>{s}</b><small>{i <= 2 ? ['9:42 AM', '10:28 AM', '1:15 PM'][i] : 'Pending'}</small></span></div>)}</div></section><section className="detail-section"><h3>Payment summary</h3><PriceLine label="Fare + taxes" value={1285} /><div className="price-total"><b>Paid via UPI</b><b>₹1,285</b></div></section><Button className="full" onClick={() => go('tracking')}><Navigation size={17} /> Track shipment</Button><Button variant="danger" className="full" onClick={() => alert('Active in-transit bookings are no longer eligible for cancellation.')}>Cancellation eligibility</Button></main></div>
}

function Notifications({ go }: { go: (screen: Screen) => void }) {
  const items = [
    { icon: Truck, title: 'Your luggage is in transit', text: 'Rahul is heading towards Bandra. Estimated delivery is 6:30 PM.', time: '2 min', unread: true },
    { icon: PackageCheck, title: 'Pickup completed', text: '2 bags were picked up safely from Mumbai Airport T2.', time: '3h', unread: true },
    { icon: CreditCard, title: 'Payment successful', text: 'Your demo payment of ₹1,285 was recorded.', time: '4h', unread: false },
    { icon: Check, title: 'Booking confirmed', text: 'Booking FE-2408-3712 is confirmed for today.', time: '4h', unread: false },
  ]
  return <div className="flow"><TopBar title="Notifications" onBack={() => go('home')} action={<button className="text-btn">Mark all read</button>} /><main className="flow-body notification-list"><div className="date-label">TODAY</div>{items.map(({ icon: Icon, title, text, time, unread }) => <button className={`notification-item ${unread ? 'unread' : ''}`} key={title}><span><Icon size={20} /></span><div><strong>{title}</strong><p>{text}</p><small>{time} ago</small></div>{unread && <i />}</button>)}</main></div>
}

function Profile({ go }: { go: (screen: Screen) => void }) {
  const rows = [
    { icon: User, label: 'Personal details', value: 'Aarav Mehta' },
    { icon: MapPin, label: 'Saved addresses', value: '2 addresses' },
    { icon: CreditCard, label: 'Payment methods', value: 'Demo only' },
    { icon: Bell, label: 'Notification preferences', value: '' },
    { icon: CircleHelp, label: 'Help & support', value: '' },
    { icon: Settings, label: 'App settings', value: '' },
  ]
  return <><TopBar title="Profile" /><main className="screen profile-screen"><div className="profile-card"><span className="profile-avatar">AM<i><Check size={11} /></i></span><div><h2>Aarav Mehta</h2><p>+91 98765 43210</p><span>FlyEase member</span></div><button>Edit</button></div><div className="profile-menu">{rows.map(({ icon: Icon, label, value }) => <button key={label}><span><Icon size={19} /></span><div><strong>{label}</strong>{value && <small>{value}</small>}</div><ChevronRight size={17} /></button>)}</div><div className="support-card"><span><Headphones size={25} /></span><div><strong>Need help with a booking?</strong><p>Our demo support team is here 24/7.</p></div><Button variant="secondary">Chat</Button></div><button className="admin-entry" onClick={() => go('admin')}><LayoutDashboard size={19} /><span><strong>Open operations dashboard</strong><small>Switch to admin prototype</small></span><ChevronRight size={18} /></button><button className="signout" onClick={() => go('welcome')}>Sign out</button><small className="version">FlyEase Prototype · v1.0</small></main></>
}

function BottomNav({ current, go }: { current: Screen; go: (screen: Screen) => void }) {
  const nav = [{ screen: 'home' as Screen, icon: Home, label: 'Home' }, { screen: 'bookings' as Screen, icon: Luggage, label: 'Bookings' }, { screen: 'tracking' as Screen, icon: Navigation, label: 'Track' }, { screen: 'profile' as Screen, icon: User, label: 'Profile' }]
  return <nav className="bottom-nav">{nav.map(({ screen, icon: Icon, label }) => <button onClick={() => go(screen)} className={current === screen ? 'active' : ''} key={screen}><span><Icon size={21} /></span><small>{label}</small></button>)}</nav>
}

function AdminDashboard({ go }: { go: (screen: Screen) => void }) {
  return <div className="admin-shell"><aside className="admin-sidebar"><Logo light /><nav><button className="active"><LayoutDashboard size={18} /> Overview</button><button><Luggage size={18} /> Bookings <span>18</span></button><button><Truck size={18} /> Couriers</button><button><Users size={18} /> Customers</button><button><CreditCard size={18} /> Payments</button><button><Settings size={18} /> Settings</button></nav><div className="admin-user"><span>OS</span><div><strong>Ops Admin</strong><small>Demo workspace</small></div></div></aside><main className="admin-main"><header><div><button className="admin-mobile-back" onClick={() => go('profile')}><ArrowLeft size={19} /></button><h1>Operations overview</h1><p>Monitor today’s luggage journeys.</p></div><div><button className="icon-btn"><Search size={19} /></button><button className="icon-btn"><Bell size={19} /></button><Button onClick={() => go('home')}>Customer app</Button></div></header><div className="admin-demo"><Sparkles size={16} /> This is a separate demo dashboard with sample operational data.</div><section className="metrics"><Metric icon={<Luggage size={21} />} label="Today’s bookings" value="128" change="+12.4%" /><Metric icon={<Truck size={21} />} label="Active deliveries" value="46" change="+8.2%" /><Metric icon={<Check size={21} />} label="Delivered today" value="72" change="94% on time" /><Metric icon={<IndianRupee size={21} />} label="Demo revenue" value="₹1.6L" change="+18.1%" /></section><div className="admin-grid"><section className="admin-card deliveries"><div className="admin-card-head"><div><h2>Live deliveries</h2><p>46 shipments currently moving</p></div><button>View all</button></div><div className="admin-map"><div className="map-grid" /><span className="admin-route a" /><span className="admin-route b" />{[[23, 30], [54, 48], [70, 26], [34, 69], [79, 73]].map(([x, y], i) => <span className="fleet-pin" style={{ left: `${x}%`, top: `${y}%` }} key={i}><Truck size={14} /></span>)}</div></section><section className="admin-card city-card"><div className="admin-card-head"><div><h2>By status</h2><p>Today’s distribution</p></div></div><div className="donut"><span><strong>128</strong><small>Total</small></span></div><div className="legend"><span><i className="teal-dot" /> In transit <b>46</b></span><span><i className="blue-dot" /> Delivered <b>72</b></span><span><i className="amber-dot" /> Pending <b>10</b></span></div></section></div><section className="admin-card table-card"><div className="admin-card-head"><div><h2>Recent bookings</h2><p>Latest customer activity</p></div><button>View all bookings</button></div><div className="admin-table"><div className="tr th"><span>BOOKING</span><span>CUSTOMER</span><span>ROUTE</span><span>COURIER</span><span>STATUS</span><span>AMOUNT</span></div>{[
    ['FE-3712', 'Aarav Mehta', 'Airport T2 → Bandra', 'Rahul Kumar', 'In transit', '₹1,285'],
    ['FE-3709', 'Nisha Shah', 'Andheri → Pune', 'Dev Singh', 'Picked up', '₹2,460'],
    ['FE-3704', 'Kabir Rao', 'CST → Powai', 'Maya Joshi', 'Delivered', '₹980'],
  ].map((row) => <div className="tr" key={row[0]}>{row.map((cell, i) => <span key={cell} className={i === 4 ? `table-status s${row[4].replace(' ', '-').toLowerCase()}` : ''}>{cell}</span>)}</div>)}</div></section></main></div>
}

function Metric({ icon, label, value, change }: { icon: ReactNode; label: string; value: string; change: string }) {
  return <div className="metric"><span>{icon}</span><div><small>{label}</small><strong>{value}</strong><em>{change}</em></div></div>
}

export default function App() {
  const [screen, setScreen] = useState<Screen>('splash')
  useEffect(() => { const timer = window.setTimeout(() => setScreen('welcome'), 1100); return () => window.clearTimeout(timer) }, [])
  const go = (next: Screen) => { setScreen(next); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  if (screen === 'splash') return <Splash />
  if (screen === 'admin') return <AdminDashboard go={go} />
  const showNav = ['home', 'bookings', 'profile'].includes(screen)
  return <div className="app-frame">
    {screen === 'welcome' && <Welcome onStart={() => go('signup')} onLogin={() => go('login')} />}
    {screen === 'login' && <AuthScreen mode="login" go={go} onDone={() => go('home')} />}
    {screen === 'signup' && <AuthScreen mode="signup" go={go} onDone={() => go('home')} />}
    {screen === 'forgot' && <AuthScreen mode="forgot" go={go} onDone={() => go('login')} />}
    {screen === 'home' && <HomeScreen go={go} />}
    {screen === 'booking' && <BookingFlow go={go} />}
    {screen === 'payment' && <PaymentScreen go={go} />}
    {screen === 'confirmed' && <Confirmed go={go} />}
    {screen === 'tracking' && <TrackingScreen go={go} />}
    {screen === 'bookings' && <BookingsScreen go={go} />}
    {screen === 'details' && <BookingDetails go={go} />}
    {screen === 'notifications' && <Notifications go={go} />}
    {screen === 'profile' && <Profile go={go} />}
    {showNav && <BottomNav current={screen} go={go} />}
  </div>
}
