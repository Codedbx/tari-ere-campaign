import { campaign, socialLinks, whatsappChatUrl } from "@/lib/campaign";
import { WaterLine } from "@/components/ui";
import { WhatsAppIcon } from "@/components/icons";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-cream">
      <div className="mx-auto max-w-[1200px] px-5 py-16 lg:px-8">
        {/* Sign-off slogan — the brand's closing word on every page */}
        <p className="font-display text-[clamp(1.6rem,4vw,3rem)] font-semibold leading-[1.15]">
          Our turn<span className="text-gold">.</span> Our voice
          <span className="text-gold">.</span> Our Tari-ere
          <span className="text-gold">.</span>
        </p>

        <div className="my-8">
          <WaterLine className="text-cream/25" />
        </div>

        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="font-display text-lg font-semibold">
              {campaign.candidate.brandName}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-cream/70">
              {campaign.race.seat} — {campaign.race.constituency}.
              <br />
              Election day: {campaign.race.electionDateLabel}.
            </p>
            <p className="mt-3 flex items-center gap-2 text-sm text-cream/70">
              <span
                aria-hidden="true"
                className="inline-block h-2 w-2 rounded-full bg-sky"
              />
              Proudly {campaign.race.party}
            </p>
          </div>

          <nav aria-label="Footer" className="text-sm">
            <p className="eyebrow mb-3 text-gold-pale">On this page</p>
            <ul className="space-y-2 text-cream/80">
              <li><a className="hover:text-gold-pale" href="#the-case">The Case</a></li>
              <li><a className="hover:text-gold-pale" href="#meet">Meet Tari-ere</a></li>
              <li><a className="hover:text-gold-pale" href="#agenda">The Agenda</a></li>
              <li><a className="hover:text-gold-pale" href="#wards">Our Wards</a></li>
              <li><a className="hover:text-gold-pale" href="#register">Voter Info</a></li>
              <li><a className="hover:text-gold-pale" href="#tell-tariere">Tell Tari-ere</a></li>
            </ul>
          </nav>

          <div className="text-sm">
            <p className="eyebrow mb-3 text-gold-pale">Reach the campaign</p>
            <ul className="space-y-2 text-cream/80">
              {whatsappChatUrl && (
                <li>
                  <a
                    className="inline-flex items-center gap-2 hover:text-gold-pale"
                    href={whatsappChatUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <WhatsAppIcon className="h-4 w-4" /> Chat on WhatsApp
                  </a>
                </li>
              )}
              {campaign.contact.email && (
                <li>
                  <a className="hover:text-gold-pale" href={`mailto:${campaign.contact.email}`}>
                    {campaign.contact.email}
                  </a>
                </li>
              )}
              {campaign.contact.officeAddress && (
                <li>{campaign.contact.officeAddress}</li>
              )}
              {socialLinks.map(([label, url]) => (
                <li key={label}>
                  <a
                    className="hover:text-gold-pale"
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {label}
                  </a>
                </li>
              ))}
              {!whatsappChatUrl && !campaign.contact.email && socialLinks.length === 0 && (
                <li className="text-cream/50">
                  Contact channels are being finalised — check back at launch.
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-cream/15 pt-6 text-xs text-cream/50 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {campaign.candidate.brandName} Campaign Organisation. All
            rights reserved.
          </p>
          <p className="rounded-[4px] border border-gold/40 px-3 py-1.5 text-gold-pale">
            Pre-launch preview — campaign details pending final verification
          </p>
        </div>
      </div>
    </footer>
  );
}
