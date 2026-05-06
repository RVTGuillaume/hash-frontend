import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { Shield, Eye, EyeOff, ArrowRight, AlertCircle } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { Spinner } from '../components/Spinner'

const MODES = [['login','Connexion'],['register','Inscription']]

export default function Login() {
  const [mode,    setMode]    = useState('login')
  const [email,   setEmail]   = useState('')
  const [pwd,     setPwd]     = useState('')
  const [showPwd, setShowPwd] = useState(false)
  const [busy,    setBusy]    = useState(false)
  const [errs,    setErrs]    = useState({})
  const [apiErr,  setApiErr]  = useState('')

  const { login, register } = useAuth()
  const toast    = useToast()
  const navigate = useNavigate()
  const location = useLocation()
  const from     = location.state?.from?.pathname || '/dashboard'

  const validate = () => {
    const e = {}
    if (!/\S+@\S+\.\S+/.test(email)) e.email = 'Adresse email invalide'
    if (pwd.length < 8)               e.pwd   = 'Minimum 8 caractères requis'
    setErrs(e)
    return !Object.keys(e).length
  }

  const submit = async (ev) => {
    ev.preventDefault()
    setApiErr('')
    if (!validate()) return
    setBusy(true)
    try {
      if (mode === 'login') await login(email, pwd)
      else                  await register(email, pwd)
      toast(mode === 'login' ? '✅ Connexion réussie !' : '✅ Compte créé !', 'success')
      navigate(from, { replace: true })
    } catch (err) {
      setApiErr(err.message)
      toast(err.message, 'error')
    } finally {
      setBusy(false)
    }
  }

  const switchMode = (m) => { setMode(m); setErrs({}); setApiErr('') }

  return (
    <main
      aria-label={`Page d'${mode === 'login' ? 'authentification' : 'inscription'}`}
      className="min-h-[calc(100dvh-4rem)] grid place-items-center px-4 py-8 relative"
    >
      {/* bg */}
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" aria-hidden="true"/>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
        w-[min(480px,80vw)] h-[min(480px,80vw)] rounded-full
        bg-[var(--accent)] opacity-[0.04] blur-[80px] pointer-events-none" aria-hidden="true"/>

      <div className="relative w-full cx-narrow a-fadeup">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-[var(--r-lg)]
            bg-[var(--accent-ghost)] border border-[var(--accent)]/30 mb-4"
            style={{minHeight:'unset',minWidth:'unset'}}>
            <Shield size={26} className="text-[var(--accent)]" />
          </div>
          <h1 className="t-h1">
            {mode === 'login' ? 'Bon retour 👋' : 'Créer un compte'}
          </h1>
          <p className="t-sm text-[var(--txt-2)] mt-1">
            {mode === 'login' ? 'Connectez-vous à HashGuard' : 'Rejoignez HashGuard gratuitement'}
          </p>
        </div>

        {/* Card */}
        <div className="card card-p">
          {/* Mode tabs */}
          <div role="tablist" aria-label="Mode d'authentification"
            className="flex p-1 rounded-[var(--r-sm)] mb-6 gap-1"
            style={{background:'var(--bg-3)'}}>
            {MODES.map(([m, l]) => (
              <button
                key={m}
                role="tab"
                aria-selected={mode === m}
                onClick={() => switchMode(m)}
                className={`flex-1 py-2 rounded-[var(--r-sm)] t-sm font-semibold transition-all
                  ${mode === m
                    ? 'bg-[var(--accent)] text-[#051015]'
                    : 'text-[var(--txt-2)] hover:text-[var(--txt)]'}`}
              >
                {l}
              </button>
            ))}
          </div>

          {/* API error */}
          {apiErr && (
            <div role="alert" className="flex items-center gap-2 p-3 rounded-[var(--r-sm)]
              bg-[var(--err-ghost)] border border-[var(--err-border)] text-[var(--err)] t-sm mb-4">
              <AlertCircle size={15} aria-hidden="true" className="shrink-0" />
              {apiErr}
            </div>
          )}

          <form onSubmit={submit} noValidate aria-label="Formulaire de connexion">
            {/* Email */}
            <div className="mb-4">
              <label htmlFor="email" className="label">Adresse email</label>
              <input
                id="email" type="email" autoComplete="email"
                value={email} onChange={e => { setEmail(e.target.value); setErrs(p=>({...p,email:''})) }}
                placeholder="vous@exemple.com"
                aria-required="true"
                aria-invalid={!!errs.email}
                aria-describedby={errs.email ? 'err-email' : undefined}
                className={`input ${errs.email ? 'input-err' : ''}`}
              />
              {errs.email && <p id="err-email" role="alert" className="field-err">{errs.email}</p>}
            </div>

            {/* Password */}
            <div className="mb-5">
              <label htmlFor="pwd" className="label">Mot de passe</label>
              <div className="relative">
                <input
                  id="pwd"
                  type={showPwd ? 'text' : 'password'}
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                  value={pwd} onChange={e => { setPwd(e.target.value); setErrs(p=>({...p,pwd:''})) }}
                  placeholder="••••••••"
                  aria-required="true"
                  aria-invalid={!!errs.pwd}
                  aria-describedby={errs.pwd ? 'err-pwd' : undefined}
                  className={`input pr-12 ${errs.pwd ? 'input-err' : ''}`}
                />
                <button type="button" onClick={() => setShowPwd(s=>!s)}
                  aria-label={showPwd ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--txt-3)]
                    hover:text-[var(--txt)] transition-colors"
                  style={{minHeight:'unset',minWidth:'unset'}}>
                  {showPwd ? <EyeOff size={17}/> : <Eye size={17}/>}
                </button>
              </div>
              {errs.pwd && <p id="err-pwd" role="alert" className="field-err">{errs.pwd}</p>}
              {mode === 'register' && (
                <p className="t-xs text-[var(--txt-3)] mt-1.5">
                  Minimum 8 caractères
                </p>
              )}
            </div>

            <button type="submit" disabled={busy} aria-busy={busy}
              className="btn btn-primary btn-full">
              {busy
                ? <><Spinner size={16}/> Chargement…</>
                : <>{mode === 'login' ? 'Se connecter' : 'Créer le compte'} <ArrowRight size={15}/></>
              }
            </button>
          </form>
        </div>

        <p className="text-center t-xs text-[var(--txt-3)] mt-4">
          Données chiffrées · SHA-512 + SHA3-512 · Zéro stockage local
        </p>
      </div>
    </main>
  )
}
