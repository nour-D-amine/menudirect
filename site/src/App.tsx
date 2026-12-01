import { useEffect, useRef, useState, type ReactNode } from "react"
import { animate, motion, useInView, useReducedMotion } from "motion/react"
import { MessageCircle } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const WHATSAPP = "https://wa.me/33785557054?text=Bonjour%2C%20je%20voudrais%20parler%20de%20mon%20restaurant%20avec%20MenuDirect"
const ORDERS_COUNT_URL = "https://api.menudirect.fr/public/orders-count"
const EASE = [0.16, 1, 0.3, 1] as const

function WhatsAppButton({ children, dark = false, compact = false }: { children: ReactNode; dark?: boolean; compact?: boolean }) {
  return (
    <a
      href={WHATSAPP}
      target="_blank"
      rel="noopener"
      className={`inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-semibold transition-transform duration-200 hover:-translate-y-px ${
        compact ? "min-h-11 px-4 text-sm" : "min-h-13 px-6 text-base"
      } ${dark ? "bg-ink text-surface" : "bg-wa text-ink hover:bg-[#1fc25c]"}`}
    >
      <MessageCircle aria-hidden className="size-[18px]" strokeWidth={1.8} />
      {children}
    </a>
  )
}

/** Cadre d'iPhone en code : affiche une capture telle quelle, ou un emplacement en attente. */
function Phone({ src, alt, children, className = "" }: { src?: string; alt?: string; children?: ReactNode; className?: string }) {
  return (
    <div className={`relative rounded-[52px] bg-[#111] p-[11px] shadow-[0_0_0_2px_#2a2a28,0_40px_80px_-30px_rgba(21,20,15,0.55)] ${className}`}>
      <div aria-hidden className="absolute top-[22px] left-1/2 z-10 h-[26px] w-[92px] -translate-x-1/2 rounded-full bg-black" />
      <div className="relative aspect-[390/664] overflow-hidden rounded-[42px] bg-surface">
        {src ? (
          <img src={src} alt={alt ?? ""} className="size-full object-cover object-top" />
        ) : (
          children ?? (
            <div className="pattern flex size-full items-center justify-center p-6 text-center text-sm text-muted-ink">
              Capture à venir
            </div>
          )
        )}
      </div>
    </div>
  )
}

function Nav() {
  return (
    <header className="sticky top-0 z-30 bg-canvas/90 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-[1200px] items-center justify-between px-4 md:px-8">
        <a href="#" aria-label="MenuDirect, accueil">
          <img src="/img/menudirect-logo.png" width={520} height={115} alt="MenuDirect" className="h-auto w-32 md:w-[150px]" />
        </a>
        <nav aria-label="Navigation principale" className="hidden gap-8 text-[15px] text-muted-ink md:flex">
          <a href="#parcours" className="hover:text-ink">Comment ça marche</a>
          <a href="#convictions" className="hover:text-ink">Nos convictions</a>
          <a href="#faq" className="hover:text-ink">FAQ</a>
        </nav>
        <WhatsAppButton compact>Parlons de votre restaurant</WhatsAppButton>
      </div>
    </header>
  )
}

function Hero() {
  const reduce = useReducedMotion()
  return (
    <section className="mx-auto max-w-[1200px] px-4 pt-10 text-center md:px-8 md:pt-18">
      <h1 className="mx-auto max-w-[20ch] text-[44px] leading-none font-semibold tracking-[-0.045em] md:text-[76px]">
        Ce soir, +&nbsp;de commandes.
        <br />
        <span className="text-muted-ink">Demain, +&nbsp;d’habitués.</span>
      </h1>
      <p className="mx-auto mt-6 max-w-[46ch] text-[17px] text-muted-ink md:text-[19px]">
        Vos clients commandent sur WhatsApp. Aucun&nbsp;%&nbsp;de commission sur vos ventes.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <WhatsAppButton>Parlons de votre restaurant</WhatsAppButton>
        <a href="#parcours" className="inline-flex min-h-13 items-center rounded-full border border-ink/25 px-6 font-semibold hover:border-ink">
          Voir comment ça marche
        </a>
      </div>

      <div className="relative mt-11 h-[470px] md:mt-16 md:h-[560px]">
        <div aria-hidden className="pattern absolute inset-x-0 bottom-0 h-[260px] rounded-[30px] bg-wa bg-blend-multiply md:h-[330px]" />
        <motion.div
          className="absolute bottom-[30px] left-1/2 w-[240px] -translate-x-1/2 md:bottom-10 md:w-[300px]"
          initial={reduce ? false : { y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.1, ease: EASE }}
        >
          <Phone alt="Carte d’un restaurant sur MenuDirect" />
        </motion.div>
        <Notification className="bottom-[250px] left-0 md:bottom-[170px] md:left-[calc(50%-430px)]" title="Nouvelle commande" detail="Plat · prix" delay={0.6} />
        <Notification className="right-0 bottom-[70px] md:right-auto md:bottom-[90px] md:left-[calc(50%+190px)]" title="Récap envoyé sur WhatsApp" detail="À emporter · prêt vers 19:00" delay={0.9} />
      </div>
    </section>
  )
}

function Notification({ title, detail, className, delay }: { title: string; detail: string; className: string; delay: number }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      aria-hidden
      className={`absolute z-20 flex items-center gap-3 rounded-card bg-surface px-3 py-2.5 text-left text-xs shadow-[0_24px_48px_-24px_rgba(21,20,15,0.4)] md:px-4 md:py-3.5 md:text-sm ${className}`}
      initial={reduce ? false : { y: 12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      <span className="size-2.5 shrink-0 rounded-full bg-wa shadow-[0_0_0_5px_rgba(37,211,102,0.2)]" />
      <span>
        <b className="block text-[13px] md:text-[15px]">{title}</b>
        <span className="text-muted-ink">{detail}</span>
      </span>
    </motion.div>
  )
}

/** Total réel des commandes, servi par Snack-Flow. La section n'apparaît qu'avec un chiffre. */
function Counter() {
  const [total, setTotal] = useState<number | null>(null)
  const [shown, setShown] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const reduce = useReducedMotion()

  useEffect(() => {
    fetch(ORDERS_COUNT_URL)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => setTotal(typeof d?.orders === "number" && d.orders > 0 ? d.orders : null))
      .catch(() => setTotal(null))
  }, [])

  useEffect(() => {
    if (total === null || !inView) return
    if (reduce) return setShown(total)
    const c = animate(0, total, { duration: 1.6, ease: EASE, onUpdate: (v) => setShown(Math.round(v)) })
    return () => c.stop()
  }, [total, inView, reduce])

  if (total === null) return null
  return (
    <section aria-label="Compteur de commandes" className="mx-auto max-w-[1200px] px-4 py-20 md:px-8 md:py-32">
      <div ref={ref} className="grid items-end gap-5 rounded-[30px] bg-dash px-6 py-10 text-white md:grid-cols-[1.2fr_1fr] md:gap-12 md:px-16 md:py-18">
        <div className="figure text-[72px] leading-[0.9] tracking-[-0.03em] md:text-[128px]">{shown.toLocaleString("fr-FR")}</div>
        <div>
          <p className="max-w-[18ch] text-xl leading-tight font-semibold tracking-[-0.02em] md:text-[26px]">commandes déjà passées avec MenuDirect.</p>
          <span className="mt-5 inline-flex items-center gap-2.5 text-[15px] text-[#A7A39A]">
            <i className="size-2 animate-pulse rounded-full bg-wa" />
            En direct
          </span>
        </div>
      </div>
    </section>
  )
}

const steps = [
  { id: "commande", label: "Il commande", title: "Un message. Votre carte. Une commande en cuisine.", text: "Pas d’application, pas de compte, pas d’appel en plein rush." },
  { id: "pilotez", label: "Vous pilotez le service", title: "Votre chiffre d’affaires, en direct sur votre téléphone.", text: "Commandes, panier moyen, heure par heure : vous savez où en est le service.", illus: "/img/illus/scene-pilotez.webp", illusAlt: "Illustration : le gérant consulte son téléphone, une courbe verte monte derrière lui." },
  { id: "revient", label: "Il revient", title: "Chaque commande vous rapporte un client.", text: "Son numéro reste chez vous. Cagnotte, promo du vendredi, code de bienvenue : il revient chez vous, pas chez le voisin.", illus: "/img/illus/scene-revient.webp", illusAlt: "Illustration : un client sur son canapé reçoit un message avec un burger." },
  { id: "grandissez", label: "Vous grandissez", title: "Votre croissance vous appartient.", text: "0 % de commission sur votre chiffre d’affaires. Que votre client commande pour 15 € ou pour 100 €, vos frais restent les mêmes. Un tarif fixe, aucun pourcentage sur vos ventes. Parce que votre réussite ne devrait pas vous coûter plus cher." },
]

function Fees() {
  const row = (amount: string) => (
    <div className="rounded-card border border-line p-3.5">
      <div className="text-xs text-muted-ink">Commande</div>
      <div className="figure mt-0.5 text-[26px]">{amount}</div>
      <div className="mt-2 flex justify-between text-xs text-muted-ink">Pourcentage prélevé <b className="figure text-ink">0&nbsp;%</b></div>
    </div>
  )
  return (
    <div role="img" aria-label="Deux commandes de 15 et 100 euros : aucun pourcentage prélevé, frais identiques" className="flex size-full flex-col gap-2.5 bg-surface px-4 pt-17 pb-4">
      {row("15,00 €")}
      {row("100,00 €")}
      <div className="rounded-card bg-bubble p-3.5">
        <div className="text-xs text-muted-ink">Vos frais</div>
        <div className="figure mt-0.5 text-xl">Identiques</div>
        <div className="mt-2 text-xs text-muted-ink">Tarif fixe par commande</div>
      </div>
    </div>
  )
}

function Journey() {
  return (
    <section id="parcours" className="mx-auto max-w-[1200px] px-4 pb-20 md:px-8 md:pb-32">
      <h2 className="text-[32px] leading-[1.05] font-semibold tracking-[-0.035em] md:text-5xl">Le parcours d’une commande.</h2>
      <p className="mt-4 max-w-[46ch] text-[17px] text-muted-ink md:text-[19px]">Tout ce que MenuDirect change pour votre restaurant.</p>
      <Tabs defaultValue="commande" className="mt-10 md:mt-12">
        <TabsList variant="line" className="h-auto w-full justify-start gap-0 overflow-x-auto rounded-none border-b border-line p-0 [scrollbar-width:none]">
          {steps.map((s, i) => (
            <TabsTrigger key={s.id} value={s.id} className="mr-4 h-auto flex-none rounded-none px-1 py-3.5 text-[15px] font-normal text-muted-ink data-active:font-semibold data-active:text-ink md:mr-7 md:text-base">
              <span className="figure mr-2 text-[13px]">0{i + 1}</span>
              {s.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {steps.map((s) => (
          <TabsContent key={s.id} value={s.id} className="mt-6 md:mt-8">
            <div className="grid overflow-hidden rounded-[30px] border border-line bg-surface md:min-h-[560px] md:grid-cols-2">
              <div className="flex flex-col justify-end gap-6 px-6 pt-8 pb-2 md:px-14 md:py-16">
                {s.illus && <img src={s.illus} alt={s.illusAlt} loading="lazy" className="w-full max-w-[280px] rounded-cat" />}
                <div>
                  <h3 className="max-w-[16ch] text-[26px] leading-[1.1] font-semibold tracking-[-0.03em] md:text-[34px]">{s.title}</h3>
                  <p className="mt-4 max-w-[40ch] text-base text-muted-ink md:text-lg">{s.text}</p>
                </div>
              </div>
              <div className="pattern relative flex h-[400px] items-end justify-center overflow-hidden bg-canvas pt-8 md:h-auto md:pt-12">
                <Phone className="-mb-[150px] w-[230px] md:-mb-[170px] md:w-[280px]">{s.id === "grandissez" ? <Fees /> : undefined}</Phone>
              </div>
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </section>
  )
}

function BigBrands() {
  return (
    <section className="mx-auto max-w-[1200px] px-4 pb-20 md:px-8 md:pb-32">
      <div className="relative md:overflow-hidden md:rounded-[30px] md:border md:border-line">
        <div className="overflow-hidden rounded-cat border border-line md:rounded-none md:border-0">
          <img
            src="/img/illus/scene-enseignes.webp"
            width={1672}
            height={941}
            loading="lazy"
            alt="Illustration : dans un snack le soir, le gérant sourit derrière son comptoir et un client montre son téléphone."
            className="h-auto w-full"
          />
        </div>
        <div className="mt-6 md:absolute md:top-1/2 md:left-12 md:mt-0 md:w-1/4 md:-translate-y-1/2">
          <h2 className="text-[32px] leading-[1.05] font-semibold tracking-[-0.035em] md:text-5xl">Comme les grandes enseignes.</h2>
          <p className="mt-5 flex flex-wrap gap-x-6 gap-y-1 text-lg font-semibold tracking-[-0.02em] text-muted-ink md:text-[22px]">
            <span>Burger King</span>
            <span>Tasty Crousty</span>
            <span>Chicken Street</span>
          </p>
          <p className="mt-4 text-base text-muted-ink">
            Ils prennent tous leurs commandes sur WhatsApp. Vos clients ont déjà le réflexe. À vous d’en profiter, sans pourcentage sur vos ventes.
          </p>
        </div>
      </div>
    </section>
  )
}

function Clients() {
  const names = ["Krunchy Spot", "O’Délice", "Crousty’s Tacos"]
  return (
    <div className="mx-auto max-w-[1200px] px-4 md:px-8">
      <div className="flex flex-wrap items-center justify-between gap-6 border-y border-line py-12 md:py-16">
        <p className="text-[15px] text-muted-ink">Ils y sont déjà</p>
        <ul className="flex flex-wrap items-center gap-6 md:gap-12">
          {names.map((n) => (
            <li key={n} className="flex items-center gap-3 text-[19px] font-semibold">
              <span aria-hidden className="grid size-12 place-items-center rounded-full border-[1.5px] border-dashed border-[#C9C3B8] text-[10px] text-muted-ink">logo</span>
              {n}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

const beliefs = [
  { title: "Les habitudes de commande ont changé.", text: "Vos clients commandent depuis leur téléphone, dans l’application qu’ils ouvrent toute la journée. Le restaurant qui s’y trouve garde ses clients. Les autres les laissent aux plateformes.", illus: "/img/illus/conviction-habitudes.webp" },
  { title: "Votre croissance ne doit pas nous enrichir à vos dépens.", text: "C’est pour cela que nous ne prenons aucun pourcentage sur vos ventes. Quand votre panier moyen grossit, c’est votre marge qui grossit, pas notre facture.", illus: "/img/illus/conviction-pourcentage.webp" },
  { title: "Un restaurant ne se pilote pas à l’aveugle.", text: "Chiffre d’affaires, commandes, panier moyen : avec les vrais chiffres de votre service, vous décidez sur du concret, plus à l’intuition.", illus: "/img/illus/conviction-pilotage.webp" },
]

function Beliefs() {
  return (
    <section id="convictions" className="mx-auto max-w-[1200px] px-4 py-20 md:px-8 md:py-32">
      <h2 className="text-[32px] leading-[1.05] font-semibold tracking-[-0.035em] md:text-5xl">Ce en quoi nous croyons.</h2>
      <ul className="mt-10 grid gap-8 md:mt-14 md:grid-cols-3 md:gap-10">
        {beliefs.map((b) => (
          <li key={b.title}>
            <img src={b.illus} alt="" loading="lazy" className="aspect-[3/2] w-full rounded-cat border border-line object-cover" />
            <h3 className="mt-6 text-xl leading-tight font-semibold tracking-[-0.01em]">{b.title}</h3>
            <p className="mt-3 text-base text-muted-ink">{b.text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

const faq = [
  ["Mes clients doivent installer une application ?", "Non. Ils écrivent sur WhatsApp, votre carte s’ouvre."],
  ["Je dois changer de caisse ?", "Non. La commande arrive dans vos outils actuels."],
  ["Le client paie en ligne ?", "Il paie comme d’habitude, au retrait ou à la livraison. Le paiement en ligne arrive bientôt."],
  ["C’est compliqué à mettre en place ?", "Envoyez-nous votre carte. On s’occupe du reste."],
  ["Combien ça coûte ?", "Un tarif fixe par commande, jamais un pourcentage de vos ventes. Écrivez-nous, on vous donne le détail."],
  ["Et si un produit est en rupture ?", "Vous le retirez de la carte en un geste, depuis votre téléphone."],
]

function Faq() {
  return (
    <section id="faq" className="mx-auto grid max-w-[1200px] gap-6 px-4 pb-20 md:grid-cols-[0.8fr_1.2fr] md:gap-16 md:px-8 md:pb-32">
      <h2 className="text-[32px] leading-[1.05] font-semibold tracking-[-0.035em] md:text-5xl">Vos questions.</h2>
      <Accordion className="border-y border-line">
        {faq.map(([q, a]) => (
          <AccordionItem key={q} value={q} className="border-line">
            <AccordionTrigger className="min-h-[72px] items-center rounded-none text-[17px] font-semibold tracking-[-0.01em] hover:no-underline md:text-[19px]">{q}</AccordionTrigger>
            <AccordionContent className="pb-6 text-base text-muted-ink">{a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  )
}

function End() {
  return (
    <div className="mx-auto max-w-[1200px] px-4 md:px-8">
      <div className="relative overflow-hidden rounded-[30px] border border-line bg-canvas">
        <img src="/img/illus/scene-fin.webp" width={1672} height={941} loading="lazy" alt="" className="h-auto w-full" />
        <div className="px-6 pb-10 md:absolute md:top-1/2 md:left-14 md:w-[36%] md:-translate-y-1/2 md:p-0">
          <h2 className="text-4xl leading-[1.05] font-semibold tracking-[-0.035em] md:text-[56px]">Les grandes enseignes s’y sont mises. À votre tour.</h2>
          <div className="mt-8">
            <WhatsAppButton dark>Parlons de votre restaurant</WhatsAppButton>
          </div>
        </div>
      </div>
    </div>
  )
}

function Footer() {
  return (
    <footer className="mx-auto max-w-[1200px] px-4 pt-18 pb-14 md:px-8">
      <div className="grid gap-10 text-[15px] md:grid-cols-[1.4fr_1fr_1fr] md:gap-12">
        <div>
          <img src="/img/menudirect-logo.png" width={520} height={115} alt="MenuDirect" className="mb-3.5 h-auto w-[140px]" />
          <p className="max-w-[32ch] text-muted-ink">La commande directe sur WhatsApp pour les restaurants indépendants.</p>
        </div>
        <nav aria-label="Produit">
          <h4 className="mb-3.5 text-[13px] font-semibold text-muted-ink">Produit</h4>
          <ul className="grid gap-2"><li><a href="#parcours">Comment ça marche</a></li><li><a href="#convictions">Nos convictions</a></li><li><a href="#faq">FAQ</a></li></ul>
        </nav>
        <nav aria-label="Informations légales">
          <h4 className="mb-3.5 text-[13px] font-semibold text-muted-ink">Légal</h4>
          <ul className="grid gap-2"><li><a href="/mentions-legales">Mentions légales</a></li><li><a href="/politique-confidentialite">Confidentialité</a></li><li><a href="/conditions-generales-vente">CGV</a></li><li><a href="/contact">Contact</a></li></ul>
        </nav>
      </div>
      <div className="mt-14 border-t border-line pt-6 text-[13px] text-muted-ink">© 2026 MenuDirect</div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Counter />
        <div className="pt-20 md:pt-32" />
        <Journey />
        <BigBrands />
        <Clients />
        <Beliefs />
        <Faq />
        <End />
      </main>
      <Footer />
    </>
  )
}
