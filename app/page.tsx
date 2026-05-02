export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          For SaaS &amp; Subscription Businesses
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Stop Losing Subscribers.<br />
          <span className="text-[#58a6ff]">Save Cancellations Automatically.</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          CancelSaver embeds a smart exit survey into your cancellation flow. Based on the reason, it instantly offers a discount, pause, or downgrade — keeping more customers without lifting a finger.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold text-base px-8 py-3 rounded-lg transition-colors duration-200"
        >
          Start Saving Subscribers — $15/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">No credit card required to try. Cancel anytime.</p>

        {/* Social proof strip */}
        <div className="mt-12 flex flex-wrap justify-center gap-8 text-center">
          <div>
            <p className="text-3xl font-bold text-white">38%</p>
            <p className="text-sm text-[#8b949e]">avg. cancellations saved</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-white">2 min</p>
            <p className="text-sm text-[#8b949e]">to embed &amp; go live</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-white">5x</p>
            <p className="text-sm text-[#8b949e]">ROI on first month</p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-3xl mx-auto px-6 pb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">How It Works</h2>
        <div className="grid sm:grid-cols-3 gap-6">
          {[
            { step: "1", title: "Embed the Widget", desc: "Paste one script tag into your cancellation page. Works with any stack." },
            { step: "2", title: "Capture the Reason", desc: "The survey asks why they're leaving — price, features, or just a break." },
            { step: "3", title: "Auto-Offer a Retention Deal", desc: "Instantly show a tailored offer: discount, pause, or plan downgrade." }
          ].map(({ step, title, desc }) => (
            <div key={step} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <div className="w-8 h-8 rounded-full bg-[#58a6ff] text-[#0d1117] font-bold flex items-center justify-center mb-4 text-sm">{step}</div>
              <h3 className="font-semibold text-white mb-2">{title}</h3>
              <p className="text-sm text-[#8b949e]">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20 text-center">
        <h2 className="text-2xl font-bold text-white mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">All-Inclusive</p>
          <p className="text-5xl font-bold text-white mb-1">$15</p>
          <p className="text-[#8b949e] text-sm mb-6">/month · cancel anytime</p>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Unlimited exit surveys",
              "Smart retention offers (discount / pause / downgrade)",
              "Analytics dashboard",
              "Campaign A/B testing",
              "Embeddable widget (any platform)",
              "Email support"
            ].map((f) => (
              <li key={f} className="flex items-start gap-2">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors duration-200"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "How do I add CancelSaver to my app?",
              a: "Copy a single script tag from your dashboard and paste it on your cancellation page. No framework-specific setup needed — it works with React, Vue, plain HTML, or any SaaS platform."
            },
            {
              q: "What retention offers can I configure?",
              a: "You can configure percentage discounts, free months, plan pauses (1–3 months), or automatic downgrades. Each offer is mapped to a specific cancellation reason so the right deal shows at the right time."
            },
            {
              q: "Does it work with Stripe, Paddle, or Lemon Squeezy?",
              a: "Yes. CancelSaver is billing-agnostic. It captures the reason and shows the offer; you apply the discount or pause through your existing billing provider via webhook or API."
            }
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <p className="font-semibold text-white mb-2">{q}</p>
              <p className="text-sm text-[#8b949e]">{a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#21262d] text-center py-8 text-xs text-[#6e7681]">
        © {new Date().getFullYear()} CancelSaver. Built for SaaS founders.
      </footer>
    </main>
  );
}
