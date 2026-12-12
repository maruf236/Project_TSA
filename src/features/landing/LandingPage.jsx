// A10: the public front page (shown to visitors who are not logged in).
import { Link } from 'react-router-dom'
import { Button, Card } from '../../shared/ui/index.js'
import { HeroArt } from '../../shared/backgrounds/index.js'
import { STEPS } from './content.js'

const WHO = [
  { title: 'Students', text: 'Find a verified rider who already travels your way and pay safely with bKash.' },
  { title: 'Student riders', text: 'Share the motorcycle trip you make anyway and cover part of the cost.' },
  { title: 'Professionals and officials', text: 'Offer a seat on your regular commute. You offer rides, you do not book them.' },
]

export default function LandingPage() {
  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-xl bg-gradient-to-br from-brand via-brand to-brand-dark px-6 py-12 text-white shadow-lg md:py-16">
        <HeroArt className="pointer-events-none absolute bottom-0 right-0 h-full w-full opacity-40 [-webkit-mask-image:linear-gradient(to_right,transparent,#000_45%)] [mask-image:linear-gradient(to_right,transparent,#000_45%)] md:w-3/5 md:opacity-100" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-brand via-brand/80 to-transparent md:via-brand/60" />
        <div className="relative max-w-2xl">
          <p className="mb-3 inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold tracking-wide">Verified rides for Bangladesh</p>
          <h1 className="mb-3 text-3xl font-bold leading-tight md:text-4xl">Shared motorcycle rides for students in Bangladesh</h1>
          <p className="mb-6 max-w-xl text-lg">Everyone is verified. You only see riders whose route really covers yours. You pay with bKash, and every trip is recorded.</p>
          <div className="flex flex-wrap gap-3">
            <Link to="/register"><Button variant="secondary">Create an account</Button></Link>
            <Link to="/login"><Button variant="ghost" className="!text-white hover:!bg-brand-dark">Log in</Button></Link>
            <Link to="/how-it-works" className="self-center text-sm underline">How it works</Link>
          </div>
          <ul className="mt-6 flex flex-wrap gap-2 text-xs font-medium">
            {['Verified students and professionals', 'bKash only', 'Every trip recorded'].map((t) => <li key={t} className="rounded-full border border-white/40 bg-white/10 px-3 py-1">{t}</li>)}
          </ul>
        </div>
      </section>
      <section aria-labelledby="who" className="grid gap-4 md:grid-cols-3">
        <h2 id="who" className="sr-only">Who it is for</h2>
        {WHO.map((w) => <Card key={w.title} title={w.title}><p className="text-sm text-slate-700">{w.text}</p></Card>)}
      </section>
      <section aria-labelledby="steps">
        <h2 id="steps" className="mb-3 text-xl font-semibold text-brand">In short</h2>
        <ol className="grid gap-3 md:grid-cols-3">
          {STEPS.slice(0, 3).map((s, i) => (
            <li key={s.title} className="rounded-md border border-slate-200 bg-white p-4 text-sm"><span className="font-bold text-brand">{i + 1}. {s.title}</span></li>
          ))}
        </ol>
        <p className="mt-3 text-sm"><Link className="text-brand underline" to="/how-it-works">See all the steps and the rules</Link></p>
      </section>
    </div>
  )
}
