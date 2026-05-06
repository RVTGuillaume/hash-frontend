import { Link } from 'react-router-dom'
import { Shield, Upload, Search, Zap, Lock, Globe, ArrowRight } from 'lucide-react'

const FEATURES = [
  { icon: Shield, title: 'Double hash',         desc: 'SHA-512 + SHA3-512 générés côté serveur simultanément.' },
  { icon: Zap,    title: 'Résultat immédiat',   desc: 'INTACT ou MODIFIÉ affiché en moins d\'une seconde.' },
  { icon: Lock,   title: 'Zéro stockage local', desc: 'Fichiers stockés sur Cloudinary. Rien en local.' },
  { icon: Globe,  title: 'PWA installable',     desc: 'Mode offline, installable sur mobile et desktop.' },
]

const STEPS = [
  { n: '01', label: 'Uploadez', desc: 'Glissez votre fichier. Les hashes sont calculés automatiquement.' },
  { n: '02', label: 'Stockez',  desc: 'L\'empreinte cryptographique est sauvegardée en base de données.' },
  { n: '03', label: 'Vérifiez', desc: 'Re-déposez n\'importe quand pour détecter toute modification.' },
]

/* ─── Fond alterné : léger voile blanc sur les sections paires ───
   Fonctionne sur TOUS les thèmes sombres, quelle que soit la valeur
   de --bg-2 dans le projet.                                         */
const BG_TINTED = { background: 'rgba(255,255,255,0.04)' }

export default function Home() {
  return (
    <main aria-label="Page d'accueil HashGuard">

      {/* ══════════════════════════════════════
          SECTION 1 — HERO
          Fond neutre, décorations cloisonnées
      ══════════════════════════════════════ */}
      <section
        aria-label="Présentation"
        style={{ position: 'relative', overflow: 'hidden' }}
      >
        {/* Décorations 100 % confinées — overflow:hidden sur le parent */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute', inset: 0,
            pointerEvents: 'none', overflow: 'hidden',
            zIndex: 0,
          }}
        >
          <div className="grid-bg" style={{ position: 'absolute', inset: 0, opacity: 0.2 }}/>
          <div style={{
            position: 'absolute',
            top: 0, left: '50%', transform: 'translateX(-50%)',
            width: 'min(560px,100vw)', height: 'min(560px,100vw)',
            borderRadius: '50%',
            background: 'var(--accent)',
            opacity: 0.05,
            filter: 'blur(120px)',
          }}/>
        </div>

        {/* Contenu hero */}
        <div
          className="cx flex flex-col items-center text-center"
          style={{ position: 'relative', zIndex: 1, paddingTop: '6rem', paddingBottom: '6rem' }}
        >
          {/* Pill badge */}
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full
              border border-[var(--accent)]/30 bg-[var(--accent-ghost)]
              t-xs t-mono text-[var(--accent)] uppercase tracking-widest mb-8 a-fadeup"
            aria-label="Technologies utilisées"
          >
            <span className="badge-dot pulse-a" aria-hidden="true"/>
            SHA-512 + SHA3-512
          </div>

          <h1
            className="t-hero text-[var(--txt)] max-w-3xl mb-5 a-fadeup"
            style={{ animationDelay: '.05s' }}
          >
            Détectez les fichiers{' '}
            <span className="text-[var(--accent)]">altérés</span>
          </h1>

          <p
            className="t-body text-[var(--txt-2)] max-w-lg mb-10 a-fadeup"
            style={{ animationDelay: '.1s' }}
          >
            HashGuard génère des empreintes cryptographiques pour chaque fichier.
            Re-déposez n'importe quand pour savoir s'il a été modifié.
          </p>

          <div
            className="flex flex-wrap items-center justify-center gap-3 a-fadeup"
            style={{ animationDelay: '.15s' }}
          >
            <Link to="/upload" className="btn btn-primary px-6 py-3">
              <Upload size={16} aria-hidden="true"/> Commencer l'upload
            </Link>
            <Link to="/verify" className="btn btn-ghost px-6 py-3">
              <Search size={16} aria-hidden="true"/> Vérifier un fichier
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          SÉPARATEUR — trait pleine largeur
      ══════════════════════════════════════ */}
      <div
        aria-hidden="true"
        style={{ height: '1px', background: 'var(--border)' }}
      />

      {/* ══════════════════════════════════════
          SECTION 2 — FEATURES
          Fond teinté (voile blanc 4 %) pour
          contraste visuel garanti
      ══════════════════════════════════════ */}
      <section
        aria-label="Fonctionnalités"
        style={BG_TINTED}
      >
        {/* Trait supérieur supplémentaire pour renforcer la coupure */}
        <div
          aria-hidden="true"
          style={{ height: '1px', background: 'var(--border)', marginBottom: 0 }}
        />

        <div className="cx" style={{ paddingTop: '5rem', paddingBottom: '5rem' }}>

          <div className="text-center mb-12 a-fadeup">
            <p className="t-xs t-mono text-[var(--accent)] uppercase tracking-widest mb-2">
              Pourquoi HashGuard
            </p>
            <h2 className="t-h2 text-[var(--txt)]">Des garanties cryptographiques solides</h2>
          </div>

          <div
            className="grid gap-4 a-fadeup"
            style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(14rem, 100%), 1fr))' }}
          >
            {FEATURES.map(({ icon: Icon, title, desc }) => (
              <article
                key={title}
                className="card card-p hover:border-[var(--accent)]/40 transition-colors group"
              >
                <div
                  className="w-10 h-10 rounded-[var(--r)] bg-[var(--bg-3)] border border-[var(--border)]
                    flex items-center justify-center mb-4
                    group-hover:border-[var(--accent)]/40 transition-colors"
                  style={{ minHeight: 'unset', minWidth: 'unset' }}
                >
                  <Icon size={18} className="text-[var(--accent)]" aria-hidden="true"/>
                </div>
                <h3 className="t-h3 mb-2">{title}</h3>
                <p className="t-sm text-[var(--txt-2)] leading-relaxed">{desc}</p>
              </article>
            ))}
          </div>

        </div>

        {/* Trait inférieur */}
        <div
          aria-hidden="true"
          style={{ height: '1px', background: 'var(--border)' }}
        />
      </section>

      {/* ══════════════════════════════════════
          SECTION 3 — HOW IT WORKS
          Fond neutre — séparé par les traits
      ══════════════════════════════════════ */}
      <section aria-label="Comment ça marche">
        <div className="cx" style={{ paddingTop: '5rem', paddingBottom: '5rem' }}>

          <div className="text-center mb-12 a-fadeup">
            <p className="t-xs t-mono text-[var(--accent)] uppercase tracking-widest mb-2">
              En 3 étapes
            </p>
            <h2 className="t-h2 text-[var(--txt)]">Comment ça marche</h2>
          </div>

          <div className="card card-p a-fadeup">
            <div
              className="grid gap-10"
              style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(12rem, 100%), 1fr))' }}
            >
              {STEPS.map(({ n, label, desc }, i) => (
                <div key={n} className="flex flex-col items-center text-center gap-4 relative">
                  {i < STEPS.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="hidden sm:block absolute"
                      style={{
                        top: '1.5rem',
                        left: 'calc(50% + 2rem)',
                        right: 'calc(-50% + 2rem)',
                        height: '1px',
                        background: 'var(--border)',
                      }}
                    />
                  )}
                  <div
                    className="w-12 h-12 rounded-full bg-[var(--accent-ghost)]
                      border border-[var(--accent)]/30
                      flex items-center justify-center
                      t-mono font-bold text-[var(--accent)] shrink-0"
                    style={{ minHeight: 'unset', minWidth: 'unset', position: 'relative', zIndex: 1 }}
                    aria-hidden="true"
                  >
                    {n}
                  </div>
                  <div>
                    <p className="t-h3 mb-1.5">{label}</p>
                    <p className="t-sm text-[var(--txt-2)] leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* ══════════════════════════════════════
          SÉPARATEUR — trait pleine largeur
      ══════════════════════════════════════ */}
      <div
        aria-hidden="true"
        style={{ height: '1px', background: 'var(--border)' }}
      />

      {/* ══════════════════════════════════════
          SECTION 4 — CTA
          Fond teinté — même palette que Features
      ══════════════════════════════════════ */}
      <section
        aria-label="Appel à l'action"
        style={BG_TINTED}
      >
        <div
          aria-hidden="true"
          style={{ height: '1px', background: 'var(--border)' }}
        />

        <div
          className="cx"
          style={{ paddingTop: '4rem', paddingBottom: '5rem' }}
        >
          <div
            className="card card-p flex flex-col sm:flex-row
              items-center justify-between gap-6
              border-[var(--accent)]/20 a-fadeup"
            style={{ background: 'var(--accent-ghost)' }}
          >
            <div className="text-center sm:text-left">
              <p className="t-h3 mb-1">Prêt à protéger vos fichiers ?</p>
              <p className="t-sm text-[var(--txt-2)]">
                Aucune installation · Fonctionne depuis le navigateur
              </p>
            </div>
            <Link to="/upload" className="btn btn-primary px-6 py-3 shrink-0">
              Démarrer <ArrowRight size={15} aria-hidden="true"/>
            </Link>
          </div>
        </div>
      </section>

    </main>
  )
}