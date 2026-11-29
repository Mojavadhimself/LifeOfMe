import { useEffect, useState, type FormEvent } from 'react'
import { Link, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import {
  ArrowLeft, ArrowUpLeft, BriefcaseBusiness, CalendarDays, ChartNoAxesCombined,
  Check, ChevronLeft, Code2, Compass, FolderKanban, Github, Globe2, LayoutDashboard,
  LockKeyhole, LogOut, Mail, Menu, Plus, ShieldCheck, Sparkles, Target, UserRound,
  Wallet, X
} from 'lucide-react'
import { isSupabaseConfigured, supabase } from './lib/supabase'

type Entry = { id: string; kind: string; title: string; details: string; status: string; amount?: number | null; entry_date?: string | null }

const nav = [
  { to: '/app', label: 'نمای کلی', icon: LayoutDashboard },
  { to: '/app/goals', label: 'اهداف', icon: Target },
  { to: '/app/schedule', label: 'برنامه‌ریزی', icon: CalendarDays },
  { to: '/app/projects', label: 'پروژه‌ها', icon: FolderKanban },
  { to: '/app/finance', label: 'مالی', icon: Wallet },
  { to: '/app/analytics', label: 'تحلیل پیشرفت', icon: ChartNoAxesCombined },
]

function Header() {
  return <header className="site-header"><Link to="/" className="brand"><span className="brand-mark">P</span><span>PERSONAL<span className="muted">.OS</span></span></Link><nav><a href="#about">درباره من</a><a href="#projects">پروژه‌ها</a><a href="#contact">ارتباط</a></nav><Link className="button button-small" to="/login"><LockKeyhole size={15}/> ورود به LifeOS</Link></header>
}

function Home() {
  return <div className="public-page"><Header/><main>
    <section className="hero wrap">
      <div className="hero-copy"><div className="eyebrow"><span className="pulse"/> فضای شخصی من در وب</div><h1>ساختن، یادگرفتن،<br/><span className="gradient-text">و بهتر شدن.</span></h1><p className="hero-lead">من یک دانشجوی علوم کامپیوتر و سازنده‌ام؛ اینجا جایی است برای نمایش مسیر، ایده‌ها و پروژه‌هایی که با علاقه دنبال می‌کنم.</p><div className="hero-actions"><a className="button" href="#projects">مشاهده پروژه‌ها <ArrowLeft size={17}/></a><a className="text-link" href="#about">بیشتر درباره من <ArrowUpLeft size={16}/></a></div><div className="hero-meta"><span><span className="meta-dot"/> در حال ساخت پروژه‌های جدید</span><span>Computer Science · Developer</span></div></div>
      <div className="hero-art"><div className="orb orb-one"/><div className="orb orb-two"/><div className="art-card"><div className="art-top"><span>PERSONAL JOURNEY</span><Sparkles size={16}/></div><div className="art-symbol">P<span>.</span></div><div className="art-bottom"><span>IDEAS INTO REALITY</span><span>01 / 04</span></div></div><div className="floating-chip chip-top"><Code2 size={15}/> Build</div><div className="floating-chip chip-bottom"><Compass size={15}/> Explore</div></div>
    </section>
    <section className="section wrap" id="about"><div className="section-kicker">01 — ABOUT</div><div className="section-heading"><h2>همیشه در مسیر <span className="gradient-text">یادگیری.</span></h2><p>به تکنولوژی، ساخت محصولات دیجیتال و حل مسئله علاقه‌مندم. این وب‌سایت دفترچه‌ای زنده از چیزهایی است که می‌سازم و تجربه می‌کنم.</p></div><div className="info-grid"><article className="info-card"><UserRound/><h3>درباره من</h3><p>دانشجوی علوم کامپیوتر با علاقه به توسعه نرم‌افزار و سیستم‌ها.</p></article><article className="info-card"><Code2/><h3>توسعه و مهندسی</h3><p>از ایده‌پردازی تا پیاده‌سازی؛ یادگیری با ساختن پروژه‌های واقعی.</p></article><article className="info-card"><Target/><h3>رشد مستمر</h3><p>هدف‌گذاری، پیگیری مسیر و تبدیل قدم‌های کوچک به دستاوردهای بزرگ.</p></article></div></section>
    <section className="section wrap" id="projects"><div className="section-kicker">02 — SELECTED WORK</div><div className="section-heading"><h2>چیزهایی که <span className="gradient-text">می‌سازم.</span></h2><p>پروژه‌ها و تجربه‌های فنی من در طول زمان به این بخش اضافه می‌شوند.</p></div><div className="project-grid"><article className="project-card project-feature"><div className="project-icon"><Sparkles/></div><span className="project-type">GAME DEVELOPMENT</span><h3>Born</h3><p>یک تجربه بازی مستقل با تمرکز بر روایت، هویت و تجربه انسانی.</p><div className="project-foot"><span>Unreal Engine</span><span className="project-status">در حال توسعه</span></div></article><article className="project-card"><div className="project-icon"><Code2/></div><span className="project-type">SYSTEMS PROGRAMMING</span><h3>AGOS / X4AGE</h3><p>مسیر ساخت یک سیستم‌عامل آموزشی و توسعه‌پذیر.</p><div className="project-foot"><span>C · Assembly</span><span className="project-status">در حال یادگیری</span></div></article><article className="project-card"><div className="project-icon"><Globe2/></div><span className="project-type">PERSONAL PROJECT</span><h3>Personal OS</h3><p>فضایی برای مدیریت اهداف، برنامه‌ها و مسیر رشد شخصی.</p><div className="project-foot"><span>React · Supabase</span><span className="project-status">در حال ساخت</span></div></article></div></section>
    <section className="contact-band wrap" id="contact"><div><div className="section-kicker">03 — CONTACT</div><h2>بیایید چیزی <span className="gradient-text">بسازیم.</span></h2><p>برای همکاری، گفتگو یا آشنایی بیشتر می‌توانی از راه‌های ارتباطی زیر استفاده کنی.</p></div><a className="button" href="mailto:hello@example.com">ارسال ایمیل <Mail size={16}/></a></section>
  </main><footer className="footer wrap"><span>© {new Date().getFullYear()} Personal OS</span><span>Designed with intention <span className="purple">✦</span></span><a href="https://github.com" target="_blank" rel="noreferrer"><Github size={16}/> GitHub</a></footer></div>
}

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [mode, setMode] = useState<'login'|'signup'>('login')
  const navTo = useNavigate()
  async function submit(e: FormEvent) {
    e.preventDefault(); setError(''); setMessage('')
    if (!supabase) { setError('اتصال فضای ابری هنوز تنظیم نشده است. مراحل راه‌اندازی داخل فایل راهنما نوشته شده است.'); return }
    setBusy(true)
    const result = mode === 'login'
      ? await supabase.auth.signInWithPassword({ email, password })
      : await supabase.auth.signUp({ email, password })
    setBusy(false)
    if (result.error) setError(result.error.message)
    else if (mode === 'signup' && !result.data.session) setMessage('حساب ساخته شد. ایمیل خود را برای تأیید بررسی کن.')
    else navTo('/app')
  }
  return <div className="login-page"><Link to="/" className="brand"><span className="brand-mark">P</span><span>PERSONAL<span className="muted">.OS</span></span></Link><div className="login-card"><div className="login-icon"><LockKeyhole/></div><div className="section-kicker">PRIVATE WORKSPACE</div><h1>{mode === 'login' ? 'خوش برگشتی.' : 'ساخت حساب'}</h1><p>برای ورود به فضای شخصی LifeOS اطلاعات حساب خود را وارد کن.</p><form onSubmit={submit}><label>ایمیل<input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/></label><label>رمز عبور<input type="password" required minLength={6} value={password} onChange={e=>setPassword(e.target.value)} placeholder="حداقل ۶ کاراکتر"/></label><button className="button full" disabled={busy}>{busy ? 'لطفاً صبر کن…' : mode === 'login' ? 'ورود به داشبورد' : 'ایجاد حساب'} <ArrowLeft size={17}/></button></form>{error && <div className="alert error">{error}</div>}{message && <div className="alert success">{message}</div>}<button className="switch-mode" onClick={()=>{setMode(mode==='login'?'signup':'login');setError('')}}>{mode==='login'?'حساب نداری؟ ثبت‌نام کن':'قبلاً حساب ساخته‌ای؟ وارد شو'}</button>{!isSupabaseConfigured && <div className="setup-note"><ShieldCheck size={16}/> فضای ابری هنوز متصل نشده؛ ابتدا راهنمای SETUP را دنبال می‌کنیم.</div>}</div><Link className="back-home" to="/">بازگشت به وب‌سایت <ChevronLeft size={15}/></Link></div>
}

function Protected({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true)
  const [ok, setOk] = useState(false)
  useEffect(() => {
    if (!supabase) { setLoading(false); return }
    supabase.auth.getSession().then(({data}) => { setOk(Boolean(data.session)); setLoading(false) })
    const {data:{subscription}} = supabase.auth.onAuthStateChange((_event, session) => setOk(Boolean(session)))
    return () => subscription.unsubscribe()
  }, [])
  if (loading) return <div className="loading-screen">در حال بررسی دسترسی…</div>
  if (!ok) return <Navigate to="/login" replace/>
  return <>{children}</>
}

function DashboardLayout({ children, title }: { children: React.ReactNode; title: string }) {
  const loc = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [email, setEmail] = useState('')
  const navTo = useNavigate()
  useEffect(() => { supabase?.auth.getUser().then(({data})=>setEmail(data.user?.email ?? '')) }, [])
  async function logout() { await supabase?.auth.signOut(); navTo('/') }
  return <div className="dashboard-shell"><aside className={`sidebar ${mobileOpen?'sidebar-open':''}`}><Link to="/" className="brand side-brand"><span className="brand-mark">P</span><span>PERSONAL<span className="muted">.OS</span></span></Link><div className="side-label">WORKSPACE</div><div className="side-links">{nav.map(item=>{const Icon=item.icon;return <Link key={item.to} to={item.to} onClick={()=>setMobileOpen(false)} className={`side-link ${loc.pathname===item.to?'active':''}`}><Icon size={18}/>{item.label}{loc.pathname===item.to&&<span className="active-mark"/>}</Link>})}</div><div className="sidebar-bottom"><div className="user-mini"><div className="avatar">P</div><div><b>فضای شخصی</b><small>{email || 'حساب کاربری'}</small></div></div><button className="logout-button" onClick={logout}><LogOut size={16}/> خروج</button></div></aside><main className="dashboard-main"><header className="dash-header"><button className="mobile-menu" onClick={()=>setMobileOpen(!mobileOpen)} aria-label="منو">{mobileOpen?<X/>:<Menu/>}</button><div><span className="dash-breadcrumb">PERSONAL OS / WORKSPACE</span><h1>{title}</h1></div><Link to="/" className="view-site"><Globe2 size={16}/> مشاهده سایت</Link></header>{children}</main></div>
}

function useEntries(kind?: string) {
  const [entries, setEntries] = useState<Entry[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  async function refresh() {
    if (!supabase) { setLoading(false); return }
    setLoading(true)
    let query = supabase.from('life_entries').select('*').order('created_at',{ascending:false})
    if (kind) query = query.eq('kind',kind)
    const {data,error} = await query
    if (error) setError(error.message); else setEntries((data ?? []) as Entry[])
    setLoading(false)
  }
  useEffect(()=>{refresh()},[kind])
  async function add(title:string, details:string, entryKind:string, amount?:number) {
    const {data:{user}} = await supabase!.auth.getUser()
    const {error} = await supabase!.from('life_entries').insert({user_id:user!.id,title,details,kind:entryKind,amount:amount ?? null})
    if(error) setError(error.message); else await refresh()
  }
  async function toggle(entry:Entry) {
    const {error} = await supabase!.from('life_entries').update({status:entry.status==='done'?'active':'done'}).eq('id',entry.id)
    if(error) setError(error.message); else await refresh()
  }
  async function remove(id:string) {
    const {error} = await supabase!.from('life_entries').delete().eq('id',id)
    if(error) setError(error.message); else await refresh()
  }
  return {entries,loading,error,add,toggle,remove,refresh}
}

function AddEntry({ kind, label, onAdd, finance=false }: {kind:string;label:string;onAdd:(title:string,details:string,kind:string,amount?:number)=>Promise<void>;finance?:boolean}) {
  const [open,setOpen]=useState(false),[title,setTitle]=useState(''),[details,setDetails]=useState(''),[amount,setAmount]=useState('')
  async function submit(e:FormEvent){e.preventDefault();if(!title.trim())return;await onAdd(title,details,kind,finance?Number(amount):undefined);setTitle('');setDetails('');setAmount('');setOpen(false)}
  return <><button className="button button-small" onClick={()=>setOpen(true)}><Plus size={16}/> افزودن {label}</button>{open&&<div className="modal-backdrop" onClick={()=>setOpen(false)}><form className="modal" onSubmit={submit} onClick={e=>e.stopPropagation()}><button type="button" className="modal-close" onClick={()=>setOpen(false)}><X/></button><h2>افزودن {label}</h2><label>عنوان<input autoFocus required value={title} onChange={e=>setTitle(e.target.value)} placeholder="عنوان را بنویس…"/></label><label>توضیحات<textarea value={details} onChange={e=>setDetails(e.target.value)} placeholder="توضیحات اختیاری"/></label>{finance&&<label>مبلغ<input type="number" value={amount} onChange={e=>setAmount(e.target.value)} placeholder="مبلغ"/></label>}<button className="button full">ذخیره</button></form></div>}</>
}

function EntryList({kind,label,empty}:{kind:string;label:string;empty:string}) {
  const {entries,loading,error,add,toggle,remove}=useEntries(kind)
  return <DashboardLayout title={label}><div className="dash-content"><div className="content-toolbar"><p>موارد خود را ثبت و مدیریت کن.</p><AddEntry kind={kind} label={label} onAdd={add}/></div><EntryPanel entries={entries} loading={loading} error={error} empty={empty} toggle={toggle} remove={remove}/></div></DashboardLayout>
}

function EntryPanel({entries,loading,error,empty,toggle,remove}:{entries:Entry[];loading:boolean;error:string;empty:string;toggle:(e:Entry)=>Promise<void>;remove:(id:string)=>Promise<void>}) {
  if(loading)return <div className="empty-state">در حال دریافت اطلاعات…</div>
  if(error)return <div className="alert error">{error}</div>
  if(!entries.length)return <div className="empty-state"><div className="empty-icon"><Sparkles/></div><h3>هنوز چیزی ثبت نشده</h3><p>{empty}</p></div>
  return <div className="entry-list">{entries.map(e=><div className="entry-row" key={e.id}><button className={`check-entry ${e.status==='done'?'checked':''}`} onClick={()=>toggle(e)}><Check size={14}/></button><div className="entry-copy"><b className={e.status==='done'?'done':''}>{e.title}</b>{e.details&&<small>{e.details}</small>}</div>{e.amount!=null&&<span className="entry-amount">{e.amount.toLocaleString('fa-IR')}</span>}<button className="delete-entry" onClick={()=>remove(e.id)} aria-label="حذف"><X size={16}/></button></div>)}</div>
}

function Overview() {
  const {entries,loading,error,add,toggle,remove}=useEntries()
  const goals=entries.filter(e=>e.kind==='goal'), tasks=entries.filter(e=>e.kind==='task'), projects=entries.filter(e=>e.kind==='project')
  const done=entries.filter(e=>e.status==='done').length
  return <DashboardLayout title="نمای کلی"><div className="dash-content"><div className="welcome-card"><div><div className="section-kicker">YOUR PERSONAL SPACE</div><h2>به فضای خودت خوش آمدی.</h2><p>هر قدم کوچک، بخشی از مسیر بزرگ‌تر توست.</p></div><div className="welcome-decoration"><Sparkles size={44}/></div></div><div className="stat-grid"><Stat icon={<Target/>} label="اهداف" value={goals.length}/><Stat icon={<CalendarDays/>} label="کارها" value={tasks.length}/><Stat icon={<FolderKanban/>} label="پروژه‌ها" value={projects.length}/><Stat icon={<Check/>} label="انجام‌شده" value={done}/></div><div className="dashboard-columns"><section className="panel"><div className="panel-heading"><div><span className="section-kicker">RECENT ACTIVITY</span><h3>کارهای اخیر</h3></div><AddEntry kind="task" label="کار" onAdd={add}/></div><EntryPanel entries={tasks.slice(0,5)} loading={loading} error={error} empty="از اینجا می‌توانی اولین کار خودت را ثبت کنی." toggle={toggle} remove={remove}/></section><section className="panel quote-panel"><div className="quote-mark">“</div><h3>مسیرت را بساز.</h3><p>لازم نیست همه‌چیز را یک‌باره تغییر بدهی. فقط قدم بعدی را بردار.</p><span>— YOUR LIFE, YOUR DESIGN</span></section></div></div></DashboardLayout>
}
function Stat({icon,label,value}:{icon:React.ReactNode;label:string;value:number}) {return <div className="stat-card"><div className="stat-icon">{icon}</div><span>{label}</span><strong>{value.toLocaleString('fa-IR')}</strong></div>}
function Finance() {
  const {entries,loading,error,add,toggle,remove}=useEntries('transaction')
  const total=entries.reduce((s,e)=>s+(e.amount||0),0)
  return <DashboardLayout title="مدیریت مالی"><div className="dash-content"><div className="finance-summary"><span>مجموع مبالغ ثبت‌شده</span><strong>{total.toLocaleString('fa-IR')} <small>واحد پولی</small></strong><p>این بخش فعلاً دفتر ثبت تراکنش‌هاست؛ دسته‌بندی درآمد و هزینه در مرحله بعد اضافه می‌شود.</p></div><div className="content-toolbar"><p>تراکنش‌های شخصی</p><AddEntry kind="transaction" label="تراکنش" onAdd={add} finance/></div><EntryPanel entries={entries} loading={loading} error={error} empty="اولین تراکنش خودت را ثبت کن." toggle={toggle} remove={remove}/></div></DashboardLayout>
}
function App() {
  return <Routes><Route path="/" element={<Home/>}/><Route path="/login" element={<Login/>}/><Route path="/app" element={<Protected><Overview/></Protected>}/><Route path="/app/goals" element={<Protected><EntryList kind="goal" label="اهداف" empty="هدف مهم بعدی خودت را ثبت کن."/></Protected>}/><Route path="/app/schedule" element={<Protected><EntryList kind="task" label="برنامه‌ریزی" empty="کارها و برنامه‌های روزانه‌ات را اینجا ثبت کن."/></Protected>}/><Route path="/app/projects" element={<Protected><EntryList kind="project" label="پروژه‌ها" empty="پروژه‌های در حال انجامت را اضافه کن."/></Protected>}/><Route path="/app/finance" element={<Protected><Finance/></Protected>}/><Route path="/app/analytics" element={<Protected><EntryList kind="note" label="یادداشت‌ها و تحلیل" empty="یادداشت‌ها و مرورهای شخصی‌ات را اینجا ثبت کن."/></Protected>}/><Route path="*" element={<Navigate to="/" replace/>}/></Routes>
}
export default App
