export default function Page() {
  const faqs = [
    {
      q: 'How does automated scheduling work?',
      a: 'We send reference check requests via email with a self-serve booking link. References pick a time slot and the call is added to both calendars automatically.'
    },
    {
      q: 'What does the AI reference summary include?',
      a: 'After each call, our AI generates a structured summary covering strengths, areas for growth, and an overall recommendation — ready to share with your hiring team.'
    },
    {
      q: 'Can I track completion rates across all candidates?',
      a: 'Yes. Your dashboard shows pending, scheduled, and completed references per candidate so nothing falls through the cracks.'
    }
  ]

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] text-[#58a6ff] text-xs font-semibold tracking-wide uppercase border border-[#30363d]">
          HR &amp; Recruiting
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Automate Reference Check<br />Scheduling &amp; Follow-Up
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Send requests, book calls, chase reminders, and get AI-powered summaries — all without lifting a finger. Built for HR teams and recruiting agencies.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Free Trial — $19/mo
        </a>
        <ul className="mt-8 flex flex-wrap justify-center gap-4 text-sm text-[#8b949e]">
          {['Automated email workflows','Calendar booking integration','AI reference summaries','Completion rate tracking'].map(f => (
            <li key={f} className="flex items-center gap-1">
              <span className="text-[#58a6ff]">✓</span> {f}
            </li>
          ))}
        </ul>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="rounded-2xl border border-[#30363d] bg-[#161b22] p-8 text-center">
          <p className="text-sm font-semibold text-[#58a6ff] uppercase tracking-wide mb-2">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$19<span className="text-xl font-normal text-[#8b949e]">/mo</span></p>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to run reference checks at scale</p>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              'Unlimited candidates & references',
              'Automated email sequences',
              'Self-serve calendar booking',
              'Smart follow-up reminders',
              'AI-generated reference summaries',
              'Completion rate dashboard'
            ].map(item => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                <span className="text-[#c9d1d9]">{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map(({ q, a }) => (
            <div key={q} className="rounded-xl border border-[#30363d] bg-[#161b22] p-6">
              <p className="font-semibold text-white mb-2">{q}</p>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#484f58] pb-8">
        &copy; {new Date().getFullYear()} RefCheck. All rights reserved.
      </footer>
    </main>
  )
}
