import { Link } from "react-router-dom";
import logo from "../assets/tiviti-logo.png";

const CATEGORIES = [
  "Voice-over",
  "Modelling",
  "Acting",
  "Presenting",
  "Photography",
  "Videography",
  "Content Creation",
  "Dance",
  "MC & Hosting",
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="blob w-80 h-80 bg-violet -top-10 -left-10" />
        <div className="blob w-96 h-96 bg-magenta top-20 right-0" />
        <div className="blob w-72 h-72 bg-sky bottom-0 left-1/3" />
        <div className="grain" />

        <div className="relative max-w-6xl mx-auto px-6 pt-16 pb-20">
          <img src={logo} alt="TIVITI" className="h-20 w-auto mb-8" />

          <p className="font-mono text-xs uppercase tracking-[0.2em] text-magenta mb-6">
            Casting Call · Now Open
          </p>
          <h1 className="font-display text-5xl md:text-7xl leading-[0.95] tracking-wide text-paper max-w-3xl">
            WHERE CREATIVITY
            <br />
            <span className="bg-brand-gradient bg-clip-text text-transparent">
              MEETS OPPORTUNITY.
            </span>
          </h1>
          <p className="text-mute text-lg max-w-xl mt-6 font-body">
            TIVITI connects voice-over artists, models and creative professionals
            with real, paid work — and clients with verified talent, ready to hire.
          </p>

          <div className="h-1 w-40 bg-brand-gradient rounded-full my-8" />

          <div className="flex flex-wrap gap-4">
            <Link
              to="/register?role=creative"
              className="bg-brand-gradient text-white font-semibold px-6 py-3 rounded-full hover:opacity-90 transition-opacity"
            >
              I'm a Creative — Get Discovered
            </Link>
            <Link
              to="/register?role=client"
              className="border border-line text-paper font-semibold px-6 py-3 rounded-full hover:border-tangerine transition-colors"
            >
              I'm Hiring — Find Talent
            </Link>
          </div>
        </div>
      </section>

      {/* Category marquee - scrolling strip of what TIVITI covers */}
      <div className="border-y border-line bg-inkdeep py-4 overflow-hidden">
        <div className="marquee-track">
          {[...CATEGORIES, ...CATEGORIES].map((c, i) => (
            <span
              key={i}
              className="font-display text-xl md:text-2xl tracking-wide text-mute px-6 whitespace-nowrap"
            >
              {c} <span className="text-magenta mx-4">★</span>
            </span>
          ))}
        </div>
      </div>

      {/* Commission model - the thesis */}
      <section className="relative border-t border-line bg-inkdeep">
        <div className="h-[3px] bg-brand-gradient" />
        <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-8">
          <div>
            <p className="font-mono text-5xl text-tangerine">10%</p>
            <h3 className="font-display text-xl mt-3 tracking-wide">SUCCESS-BASED COMMISSION</h3>
            <p className="text-mute text-sm mt-2">
              No listing fees. No subscriptions. TIVITI earns only when you do.
            </p>
          </div>
          <div>
            <p className="font-mono text-5xl text-magenta">0</p>
            <h3 className="font-display text-xl mt-3 tracking-wide">NO GIG, NO COMMISSION</h3>
            <p className="text-mute text-sm mt-2">
              If a creative doesn't earn, TIVITI doesn't earn. Interests fully aligned.
            </p>
          </div>
          <div>
            <p className="font-mono text-5xl text-sky">1</p>
            <h3 className="font-display text-xl mt-3 tracking-wide">BOARD, VERIFIED TALENT</h3>
            <p className="text-mute text-sm mt-2">
              Every opportunity and every profile is screened for a trusted marketplace.
            </p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="relative overflow-hidden">
        <div className="blob w-96 h-96 bg-leaf top-1/2 -right-20" />
        <div className="relative max-w-6xl mx-auto px-6 py-20">
          <h2 className="font-display text-3xl tracking-wide mb-10">THE PIPELINE</h2>
          <div className="grid md:grid-cols-4 gap-6 font-mono text-sm">
            {[
              ["01", "Showcase", "Build a Creative Card with your portfolio, voice samples and skills.", "text-violet"],
              ["02", "Get Discovered", "Appear in client searches and the Opportunity Board.", "text-magenta"],
              ["03", "Apply & Get Hired", "Apply directly, or let TIVITI negotiate on your behalf.", "text-tangerine"],
              ["04", "Get Paid", "Complete the job, get paid, and build your reputation.", "text-sky"],
            ].map(([n, title, body, color]) => (
              <div key={n} className="border-t-2 border-line pt-4">
                <span className={color}>{n}</span>
                <h4 className="font-display text-base tracking-wide text-paper mt-2 mb-1 normal-case">
                  {title}
                </h4>
                <p className="text-mute font-body">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
