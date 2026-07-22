import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import {
  ButtonLink,
  PaddleStroke,
  SectionHeading,
  StampBadge,
  WaterLine,
} from "@/components/ui";
import { PaddleIcon, PillarIcon, WhatsAppIcon } from "@/components/icons";
import { campaign, whatsappChatUrl } from "@/lib/campaign";
import { pillars } from "@/lib/content/agenda";

/* ============================== HERO ============================== */

function Hero() {
  return (
    <section className="mx-auto max-w-[1200px] px-5 pb-16 pt-12 lg:px-8 lg:pb-24 lg:pt-20">
      <div className="grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="eyebrow mb-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-delta">
            <PaddleStroke />
            {campaign.race.constituency} • {campaign.race.seat} •{" "}
            {campaign.race.year}
          </p>
          <h1 className="font-display text-[clamp(2.4rem,5vw+1rem,4.5rem)] font-semibold leading-[1.05] text-ink">
            It&rsquo;s <em className="text-delta">our turn</em> to be heard.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/80">
            Barr. Tari-ere J.K Gita has spent years organising our women, our
            youth, and our communities — long before any election. Now the
            constituency&rsquo;s own agreement says the seat comes home to Ward
            1. Let&rsquo;s take our turn, together.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <ButtonLink href="#join">Join the Movement</ButtonLink>
            <ButtonLink href="#agenda" variant="outline">
              Read Her Agenda
            </ButtonLink>
          </div>
        </div>

        {/* Portrait panel — poster treatment placeholder until the hero shoot (docs/09).
            Real photo drops in here; the stamp and paddle stay as overlay elements. */}
        <div className="lg:col-span-5">
          <div className="halftone-light relative aspect-[4/5] overflow-hidden rounded-[4px] bg-ink">
            <span
              aria-hidden="true"
              className="absolute -left-10 top-1/3 h-[3px] w-56 -rotate-[30deg] rounded-full bg-gold/70"
            />
            <p
              aria-hidden="true"
              className="absolute inset-x-0 top-[16%] text-center font-display text-[7rem] font-bold leading-none text-cream/[0.07]"
            >
              TJK
            </p>
            <StampBadge
              text="LATIK ACCORD • 2018 • THE PADDLE PASSES ON • "
              center="TJK"
              className="absolute right-5 top-5 h-28 w-28 -rotate-[8deg] text-gold-pale"
            />
            <div className="absolute inset-x-4 bottom-4 rounded-[4px] bg-cream p-4">
              <p className="font-display text-lg font-semibold text-ink">
                {campaign.candidate.fullName}
              </p>
              <p className="mt-1 text-sm text-ink/70">
                Barrister • Grassroots mobiliser • Daughter of Ward 1
              </p>
              <p className="mt-2 text-xs italic text-ink/50">
                Official portrait arrives with the campaign shoot.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================== TRUST STRIP =========================== */

const trustItems = [
  "Barrister & community advocate",
  "Coordinator, Women of Excellence",
  "Daughter of Isampou, Ward 1",
  "Backed by the Creek Communities of Wards 4 & 5",
];

function TrustStrip() {
  return (
    <section
      aria-label="Credentials"
      className="border-y border-ink/10 bg-white"
    >
      <ul className="mx-auto flex max-w-[1200px] items-stretch gap-8 overflow-x-auto px-5 py-5 lg:justify-between lg:px-8">
        {trustItems.map((item) => (
          <li
            key={item}
            className="flex shrink-0 items-center gap-3 text-sm font-medium text-ink/80"
          >
            <PaddleIcon className="h-4 w-4 shrink-0 text-gold-deep" />
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ============================ THE CASE ============================ */

const caseBeats = [
  {
    stat: "28",
    statLabel: "Years",
    title: "One axis has held the seat since 1999.",
    body: "Good people served — but a constituency is bigger than one address. For twenty-eight years, the Ekeremor 1 seat has not moved.",
  },
  {
    stat: "1",
    statLabel: "Agreement",
    title: "In 2018, our leaders wrote fairness down.",
    body: "The Latik Accord: the seat rotates — Ward 1, then the Creek Communities, then home again. Not a favour. A promise, signed by the constituency itself.",
  },
  {
    stat: "8",
    statLabel: "Communities",
    title: "On 11 May 2026, the creeks answered.",
    body: "Eight creek communities in Wards 4 & 5 stood publicly behind Tari-ere Gita of Ward 1. Not because she is theirs — because the agreement protects everyone's turn. That is what unity looks like.",
  },
];

function TheCase() {
  return (
    <section id="the-case" className="halftone-light bg-ink py-20 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-5 lg:px-8">
        <SectionHeading
          light
          eyebrow="The Case"
          title="Why this seat, why her, why now."
        />
        <div className="mt-14 space-y-14">
          {caseBeats.map((beat, i) => (
            <div
              key={beat.stat}
              className={`grid items-center gap-6 md:grid-cols-12 ${
                i % 2 === 1 ? "md:text-right" : ""
              }`}
            >
              <div
                className={`md:col-span-4 ${i % 2 === 1 ? "md:order-2" : ""}`}
              >
                <p className="font-display text-[clamp(4.5rem,9vw,7.5rem)] font-bold leading-none text-gold">
                  {beat.stat}
                  <span className="ml-3 align-middle font-sans text-sm font-semibold uppercase tracking-[0.14em] text-gold-pale">
                    {beat.statLabel}
                  </span>
                </p>
              </div>
              <div
                className={`md:col-span-7 ${
                  i % 2 === 1 ? "md:order-1 md:col-start-1" : "md:col-start-6"
                }`}
              >
                <h3 className="font-display text-xl font-semibold text-cream lg:text-2xl">
                  {beat.title}
                </h3>
                <p className="mt-3 leading-relaxed text-cream/75">
                  {beat.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ========================== MEET TARI-ERE ========================== */

function Meet() {
  return (
    <section id="meet" className="mx-auto max-w-[1200px] px-5 py-20 lg:px-8 lg:py-28">
      <div className="grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="halftone-dark relative aspect-square overflow-hidden rounded-[4px] bg-mist">
            <StampBadge
              text="ISAMPOU • AYAMASA • TARAKIRI • WARD 1 • "
              center="EK-1"
              className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rotate-[6deg] text-delta"
            />
            <p className="absolute inset-x-6 bottom-5 text-xs italic text-ink/50">
              Community photography arrives with the campaign shoot — real
              people, real places, no stock.
            </p>
          </div>
        </div>
        <div className="lg:col-span-7">
          <SectionHeading
            eyebrow="Meet Tari-ere"
            title="A barrister. A mobiliser. A daughter of the Tarakiri creeks."
          />
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/80">
            Before politics, there was the work: years of organising women
            across Bayelsa as Coordinator of Women of Excellence, and years of
            grassroots service in government. She didn&rsquo;t come because of
            election season — election season came to meet her already working.
          </p>
          <p className="mt-4 max-w-xl leading-relaxed text-ink/70">
            Only three of the twenty-four seats in Bayelsa&rsquo;s Assembly are
            held by women. Ekeremor 1 can change that arithmetic — with a
            candidate the constituency already knows by name.
          </p>
          <div className="mt-8">
            <WaterLine />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================= AGENDA ============================= */

function Agenda() {
  return (
    <section id="agenda" className="bg-mist py-20 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-5 lg:px-8">
        <SectionHeading
          eyebrow="The Agenda"
          title="Six promises a State Assembly member can actually keep."
        />
        <p className="mt-4 max-w-2xl leading-relaxed text-ink/70">
          An Assembly member makes laws, fights for our share of the budget,
          checks the executive, and pulls programs home. Every promise below
          lives inside those powers — measurable, checkable, on the record.
        </p>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {pillars.map((pillar) => (
            <article
              key={pillar.id}
              className="group rounded-[4px] border border-ink/15 bg-white p-6 transition-shadow hover:shadow-card"
            >
              <PillarIcon name={pillar.icon} className="h-9 w-9 text-delta" />
              <h3 className="mt-4 font-display text-lg font-semibold text-ink">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">
                {pillar.line}
              </p>
              <div className="mt-5 h-[3px] w-10 bg-gold transition-all duration-200 group-hover:w-full" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ======================= WARDS / CONSTITUENCY ======================= */

function WardSketch() {
  /* Stylised creek sketch — deliberately not-to-scale. The accurate ward map
     ships with the Constituency page after boundaries are verified (docs/09). */
  return (
    <svg
      viewBox="0 0 420 320"
      className="w-full"
      role="img"
      aria-label="Stylised sketch of Ekeremor Constituency 1 showing Wards 1 to 5 along the creeks"
    >
      <g fill="none" stroke="currentColor" strokeWidth="1.3" className="text-ink/25">
        <path d="M10 60 C 90 40, 150 90, 210 80 S 340 40, 410 70" />
        <path d="M0 140 C 70 120, 140 170, 220 160 S 350 120, 420 150" />
        <path d="M20 230 C 100 210, 160 260, 240 245 S 360 210, 415 240" />
        <path d="M120 45 C 130 90, 115 140, 130 190 S 150 260, 140 305" />
        <path d="M290 55 C 300 100, 285 150, 300 200 S 315 265, 305 310" />
      </g>
      <g className="font-sans">
        {/* Ward 1 — home ward, emphasised */}
        <circle cx="128" cy="140" r="13" fill="#D4A03C" />
        <circle cx="128" cy="140" r="19" fill="none" stroke="#0F5132" strokeWidth="1.5" strokeDasharray="3 3" />
        <text x="128" y="145" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0A2E23">1</text>
        <text x="128" y="112" textAnchor="middle" fontSize="11" fontWeight="600" fill="#0A2E23">Ward 1 — home</text>
        <text x="128" y="176" textAnchor="middle" fontSize="10" fill="#0A2E23" opacity="0.6">Isampou · Ayamasa</text>

        <circle cx="225" cy="85" r="10" fill="#DCEFE3" stroke="#0A2E23" strokeWidth="1.2" />
        <text x="225" y="89" textAnchor="middle" fontSize="10" fontWeight="600" fill="#0A2E23">2</text>

        <circle cx="330" cy="150" r="10" fill="#DCEFE3" stroke="#0A2E23" strokeWidth="1.2" />
        <text x="330" y="154" textAnchor="middle" fontSize="10" fontWeight="600" fill="#0A2E23">3</text>

        {/* Wards 4 & 5 — the endorsing creek communities */}
        <circle cx="205" cy="245" r="11" fill="#0F5132" />
        <text x="205" y="249" textAnchor="middle" fontSize="10" fontWeight="700" fill="#F7F3E9">4</text>
        <circle cx="305" cy="255" r="11" fill="#0F5132" />
        <text x="305" y="259" textAnchor="middle" fontSize="10" fontWeight="700" fill="#F7F3E9">5</text>
        <text x="255" y="290" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#0F5132">
          Creek Communities — endorsed 11 May 2026
        </text>
      </g>
      <text x="12" y="312" fontSize="9" fill="#0A2E23" opacity="0.45">
        Stylised sketch, not to scale — full ward map coming with the Constituency page
      </text>
    </svg>
  );
}

function Wards() {
  return (
    <section id="wards" className="mx-auto max-w-[1200px] px-5 py-20 lg:px-8 lg:py-28">
      <div className="grid items-center gap-12 lg:grid-cols-12">
        <div className="order-2 lg:order-1 lg:col-span-6">
          <WardSketch />
        </div>
        <div className="order-1 lg:order-2 lg:col-span-6">
          <SectionHeading
            eyebrow="Our Wards, Our People"
            title="One constituency. Every ward counts."
          />
          <p className="mt-6 max-w-xl leading-relaxed text-ink/80">
            The Latik Accord is not about one ward winning — it is about no
            ward being left waiting forever. When the seat rotates, every
            community knows its turn is protected. That is why communities
            outside Ward 1 were the first to stand up for a Ward 1 candidate.
          </p>
          {/* The resolution, presented like the document it is */}
          <div className="relative mt-8 max-w-xl rounded-[4px] border border-dashed border-delta/50 bg-white p-6">
            <p className="eyebrow text-delta">Resolution • 11 May 2026</p>
            <p className="mt-3 font-display text-lg leading-snug text-ink">
              &ldquo;Eight creek communities of Wards 4 &amp; 5 resolve to
              uphold the rotational arrangement and endorse Barr. Tari-ere Gita
              of Ward 1 for the 2027 State House of Assembly election.&rdquo;
            </p>
            <p className="mt-3 text-xs text-ink/50">
              Summarised from the communities&rsquo; joint resolution, as
              reported. Full document to be published on the Constituency page.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================== VOTER INFO =========================== */

const voterChecklist = ["18 years or older", "A valid NIN", "Register, then collect your PVC"];

function Register() {
  return (
    <section id="register" className="border-y border-ink/10 bg-white py-20 lg:py-24">
      <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-5 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-7">
          <p className="eyebrow mb-3 flex items-center gap-3 text-alert">
            <span aria-hidden="true" className="inline-block h-[3px] w-7 -skew-y-6 rounded-full bg-alert" />
            Registration is on now
          </p>
          <h2 className="font-display text-[clamp(1.7rem,3vw+0.8rem,2.8rem)] font-semibold leading-[1.12] text-ink">
            Your card is your paddle.
          </h2>
          <p className="mt-4 max-w-xl leading-relaxed text-ink/75">
            We cannot take our turn without our PVCs. If you are from Ekeremor
            — at home or in Yenagoa, Port Harcourt, Lagos — your registration
            is the first vote you cast.
          </p>
          <ul className="mt-6 flex flex-wrap gap-3">
            {voterChecklist.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 rounded-[4px] border border-alert/30 bg-alert/5 px-4 py-2 text-sm font-medium text-ink"
              >
                <span aria-hidden="true" className="font-bold text-alert">✓</span>
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-ink/50">
            Dates and requirements follow INEC announcements — always verify at
            inecnigeria.org. APC members: the party&rsquo;s e-registration is
            also running; ask your ward coordinator.
          </p>
        </div>
        <div className="lg:col-span-5">
          <div className="rounded-[4px] bg-cream p-8">
            <p className="font-display text-xl font-semibold text-ink">
              Take five minutes. Bring five people.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink/70">
              Register yourself, then make sure five people in your household
              or compound are registered too. That is how constituencies take
              their turn.
            </p>
            <div className="mt-6">
              <ButtonLink href="https://cvr.inecnigeria.org" external>
                INEC voter registration
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================ JOIN BAND ============================ */

function Join() {
  return (
    <section id="join" className="halftone-light bg-delta py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-5 text-center lg:px-8">
        <h2 className="mx-auto max-w-3xl font-display text-[clamp(1.9rem,3.5vw+0.8rem,3.2rem)] font-semibold leading-[1.12] text-cream">
          There&rsquo;s a seat in this canoe for you.
        </h2>
        <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-cream/80">
          Knock on ten doors in Ayamasa. Admin one WhatsApp group from Yenagoa.
          Observe one polling unit on election day. Movements are made of
          neighbours — be one.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <ButtonLink href="#tell-tariere">Leave your details</ButtonLink>
          {whatsappChatUrl && (
            <ButtonLink href={whatsappChatUrl} variant="outline-light" external>
              <WhatsAppIcon className="mr-2 h-4 w-4" /> Chat on WhatsApp
            </ButtonLink>
          )}
        </div>
      </div>
    </section>
  );
}

/* ========================== TELL TARI-ERE ========================== */

const wardOptions = [
  "Ward 1 — Tarakiri (Isampou, Ayamasa)",
  "Ward 2",
  "Ward 3",
  "Ward 4 — Creek Communities",
  "Ward 5 — Creek Communities",
  "Outside the constituency / diaspora",
  "Not sure",
];

const fieldClass =
  "w-full rounded-[4px] border border-ink/15 bg-white px-4 py-3 text-[0.95rem] text-ink placeholder:text-ink/40 focus:border-delta focus:outline-none focus:ring-2 focus:ring-delta/30";

function TellTariere() {
  return (
    <section id="tell-tariere" className="mx-auto max-w-[1200px] px-5 py-20 lg:px-8 lg:py-28">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="Tell Tari-ere"
            title="What is the one thing your community needs most?"
          />
          <p className="mt-5 max-w-md leading-relaxed text-ink/75">
            Not a form that disappears into a cupboard. She reads these
            herself — and a coordinator will reach you on WhatsApp within 48
            hours.
          </p>
          <div className="mt-8">
            <WaterLine />
          </div>
        </div>

        {/* Netlify Forms: activates automatically when deployed on Netlify (docs/06).
            Locally the submit posts nowhere — expected until deploy. */}
        <form
          name="tell-tariere"
          method="POST"
          data-netlify="true"
          netlify-honeypot="bot-field"
          className="lg:col-span-7"
        >
          <input type="hidden" name="form-name" value="tell-tariere" />
          <p className="hidden">
            <label>
              Don&rsquo;t fill this out: <input name="bot-field" />
            </label>
          </p>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="tt-name" className="mb-1.5 block text-sm font-medium text-ink">
                Your name <span className="text-ink/40">(optional)</span>
              </label>
              <input id="tt-name" name="name" type="text" autoComplete="name" className={fieldClass} />
            </div>
            <div>
              <label htmlFor="tt-phone" className="mb-1.5 block text-sm font-medium text-ink">
                Phone / WhatsApp
              </label>
              <input
                id="tt-phone"
                name="phone"
                type="tel"
                required
                autoComplete="tel"
                placeholder="e.g. 0801 234 5678"
                className={fieldClass}
              />
            </div>
            <div>
              <label htmlFor="tt-ward" className="mb-1.5 block text-sm font-medium text-ink">
                Your ward
              </label>
              <select id="tt-ward" name="ward" required defaultValue="" className={fieldClass}>
                <option value="" disabled>
                  Select your ward
                </option>
                {wardOptions.map((ward) => (
                  <option key={ward} value={ward}>
                    {ward}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="tt-intent" className="mb-1.5 block text-sm font-medium text-ink">
                I want to
              </label>
              <select id="tt-intent" name="intent" required defaultValue="" className={fieldClass}>
                <option value="" disabled>
                  Choose one
                </option>
                <option>Share a community need</option>
                <option>Volunteer with the campaign</option>
                <option>Both</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="tt-message" className="mb-1.5 block text-sm font-medium text-ink">
                The one thing my community needs most
              </label>
              <textarea
                id="tt-message"
                name="message"
                required
                rows={4}
                className={fieldClass}
                placeholder="Tell her plainly — a road, a clinic, a teacher, a jetty…"
              />
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-5">
            <button
              type="submit"
              className="inline-flex min-h-12 items-center justify-center rounded-[4px] bg-gold px-6 py-3 text-[0.8125rem] font-semibold uppercase tracking-[0.09em] text-ink transition-all duration-150 hover:-translate-y-px hover:bg-gold-deep"
            >
              Send it to Tari-ere
            </button>
            <p className="text-xs text-ink/50">
              Your details stay with the campaign team. Never shared, never
              sold.
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}

/* ============================== PAGE ============================== */

export default function HomePage() {
  return (
    <div id="top">
      <Header />
      <main id="main">
        <Hero />
        <TrustStrip />
        <TheCase />
        <Meet />
        <Agenda />
        <Wards />
        <Register />
        <Join />
        <TellTariere />
      </main>
      <Footer />
    </div>
  );
}
