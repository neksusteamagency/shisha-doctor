export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-text">
        <h1>Everything your shisha needs, chosen with care.</h1>
        <p>Shisha, hoses, bowls, herbal tobacco, charcoal, vapes and every accessory in between. Order for delivery in Scarborough or message us on WhatsApp.</p>
        <a className="btn" href="#products">Browse products</a>
      </div>
      <svg className="hookah" viewBox="0 0 260 440" role="img" aria-label="Gold line drawing of a shisha">
        <g className="smoke" fill="none" strokeLinecap="round">
          <path d="M130 70 C100 50 160 30 125 8" />
          <path d="M140 66 C170 46 110 24 148 2" />
        </g>
        <g fill="none" stroke="#c8a24a" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
          <path d="M104 118 L156 118 L146 84 L114 84 Z" />
          <rect x="98" y="118" width="64" height="12" rx="3" />
          <path d="M122 130 L122 250 M138 130 L138 250" />
          <path d="M104 160 L156 160 M108 200 L152 200" />
          <path d="M90 250 L170 250 L196 300 L196 380 Q196 410 130 410 Q64 410 64 380 L64 300 Z" />
          <path d="M70 330 Q130 350 190 330" />
          <path d="M196 320 C246 320 246 250 222 214 C208 192 238 160 228 138" />
          <path d="M64 320 C30 320 30 360 52 366" />
        </g>
      </svg>
    </section>
  )
}
