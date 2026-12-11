import Image from "next/image";
import type { Metadata } from "next";
import { profile, ventures } from "@/lib/data";
import { buildSignatureHtml, signaturePlainText } from "@/lib/signatureHtml";
import CopyHtmlPanel from "./CopyHtmlPanel";
import styles from "./signature.module.css";

export const metadata: Metadata = {
  title: "Email Signature Mockup",
  description: "A visual email signature concept for Muhammad Gulzaib.",
  robots: { index: false, follow: false },
};

const role = profile.headline.split("|")[0]?.trim() || "Senior Full Stack Engineer";
const focus = profile.headline
  .split("|")
  .slice(3)
  .map((item) => item.trim())
  .filter(Boolean)
  .join(" · ");
const company = ventures.find((venture) => venture.name === "SynergyFlow Labs");
const websiteLabel = profile.website.replace(/^https?:\/\//, "").replace(/\/$/, "");
const phoneHref = `tel:${profile.phone.replace(/[^\d+]/g, "")}`;
const signatureHtml = buildSignatureHtml();

function Icon({ name }: { name: "mail" | "phone" | "globe" | "arrow" | "pin" }) {
  const common = {
    "aria-hidden": true as const,
    className: styles.icon,
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.7,
    viewBox: "0 0 24 24",
  };

  if (name === "mail") {
    return (
      <svg {...common}>
        <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
        <path d="m4.5 7 7.5 5.7L19.5 7" />
      </svg>
    );
  }

  if (name === "phone") {
    return (
      <svg {...common}>
        <path d="M7.2 3.8h2.4l1.2 4-1.8 1.5a15.3 15.3 0 0 0 5.7 5.7l1.5-1.8 4 1.2v2.4c0 1.1-.9 2-2 2A16.2 16.2 0 0 1 5.2 5.8c0-1.1.9-2 2-2Z" />
      </svg>
    );
  }

  if (name === "globe") {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M3.8 12h16.4M12 3.5a13 13 0 0 1 0 17M12 3.5a13 13 0 0 0 0 17" />
      </svg>
    );
  }

  if (name === "pin") {
    return (
      <svg {...common}>
        <path d="M19 10.2c0 5-7 10.3-7 10.3S5 15.2 5 10.2a7 7 0 1 1 14 0Z" />
        <circle cx="12" cy="10" r="2.2" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path d="M7 17 17 7M7.5 7H17v9.5" />
    </svg>
  );
}

function SocialLink({ href, short, label }: { href: string; short: string; label: string }) {
  return (
    <a className={styles.socialLink} href={href} target="_blank" rel="noreferrer" aria-label={`${label} profile`}>
      <span className={styles.socialInitial} aria-hidden="true">
        {short}
      </span>
      <span>{label}</span>
      <Icon name="arrow" />
    </a>
  );
}

export default function SignaturePreviewPage() {
  return (
    <main className={styles.stage}>
      <div className={styles.ambient} aria-hidden="true" />
      <div className={styles.shell}>
        <header className={styles.topbar}>
          <a className={styles.brand} href="/" aria-label="Back to Muhammad Gulzaib's portfolio">
            <span className={styles.brandMark}>MG</span>
            <span className={styles.brandName}>GULZAIB <span>/</span> SIGNATURE</span>
          </a>
          <div className={styles.topbarNote}>
            <span className={styles.statusDot} />
            <span>DESIGN STUDY&nbsp; 01</span>
          </div>
        </header>

        <section className={styles.intro} aria-labelledby="page-title">
          <div>
            <p className={styles.kicker}><span /> PERSONAL BRAND / EMAIL</p>
            <h1 id="page-title">A clear signal<br />for what you <em>build.</em></h1>
            <p className={styles.introLead}>
              A considered, compact signature for a full-stack engineer building AI systems and SaaS products.
            </p>
          </div>
          <div className={styles.introAside}>
            <span>01</span>
            <p>VISUAL MOCKUP<br />NAVY / COBALT<br />PORTRAIT INCLUDED</p>
          </div>
        </section>

        <section className={styles.preview} aria-labelledby="preview-title">
          <div className={styles.sectionHeader}>
            <div>
              <p className={styles.sectionEyebrow}>01 / SIGNATURE</p>
              <h2 id="preview-title">Visual mockup</h2>
            </div>
            <span className={styles.previewBadge}><span /> EMAIL PREVIEW · DESKTOP</span>
          </div>

          <div className={styles.emailCanvas}>
            <div className={styles.mailChrome}>
              <div className={styles.windowDots} aria-hidden="true"><i /><i /><i /></div>
              <span className={styles.mailChromeLabel}>COMPOSE / MESSAGE PREVIEW</span>
              <span className={styles.mailChromeRight}>✳ &nbsp;···</span>
            </div>
            <div className={styles.emailBody}>
              <p className={styles.messageContext}>Looking forward to the conversation.<br />Best,</p>

              <article className={styles.signatureCard} aria-label={`Email signature preview for ${profile.name}`}>
                <div className={styles.accentLine} />
                <div className={styles.signatureMain}>
                  <div className={styles.portrait}>
                    <Image
                      className={styles.portraitImage}
                      src="/gulzaib-signature.jpg"
                      width={104}
                      height={104}
                      sizes="104px"
                      alt="Portrait of Muhammad Gulzaib"
                    />
                  </div>

                  <div className={styles.identity}>
                    <div className={styles.identityMeta}>
                      <span className={styles.identityLabel}>PERSONAL / PROFESSIONAL</span>
                      <span className={styles.location}><Icon name="pin" />{profile.location}</span>
                    </div>
                    <h3 className={styles.name}>{profile.name}</h3>
                    <p className={styles.role}>{role}<span> · </span>{focus || "AI Systems · SaaS"}</p>
                    <div className={styles.identityBottom}>
                      <p className={styles.companyLine}>
                        <span className={styles.companyDot} />
                        <span>{company?.role || "Founder & CEO"}</span>
                        <span className={styles.companySlash}>/</span>
                        <strong>{company?.name || "SynergyFlow Labs"}</strong>
                      </p>
                      <nav className={styles.socials} aria-label="Social profiles">
                        <SocialLink href={profile.linkedin} short="in" label="LinkedIn" />
                        <SocialLink href={profile.github} short="GH" label="GitHub" />
                      </nav>
                    </div>
                  </div>
                </div>

                <div className={styles.contactStrip}>
                  <a className={styles.contactItem} href={`mailto:${profile.email}`}>
                    <span className={styles.contactIcon}><Icon name="mail" /></span>
                    <span className={styles.contactCopy}>
                      <span className={styles.contactLabel}>EMAIL</span>
                      <strong>{profile.email}</strong>
                    </span>
                    <Icon name="arrow" />
                  </a>
                  <a className={styles.contactItem} href={phoneHref}>
                    <span className={styles.contactIcon}><Icon name="phone" /></span>
                    <span className={styles.contactCopy}>
                      <span className={styles.contactLabel}>PHONE</span>
                      <strong>{profile.phone}</strong>
                    </span>
                    <Icon name="arrow" />
                  </a>
                  <a className={styles.contactItem} href={profile.website} target="_blank" rel="noreferrer">
                    <span className={styles.contactIcon}><Icon name="globe" /></span>
                    <span className={styles.contactCopy}>
                      <span className={styles.contactLabel}>WEB</span>
                      <strong>{websiteLabel}</strong>
                    </span>
                    <Icon name="arrow" />
                  </a>
                </div>
              </article>
            </div>
          </div>

          <div className={styles.annotations}>
            <article className={styles.annotation}>
              <span className={styles.annotationIndex}>A / IDENTITY</span>
              <p><strong>{profile.name}</strong>, with the senior engineer and AI systems focus up front.</p>
            </article>
            <article className={styles.annotation}>
              <span className={styles.annotationIndex}>B / PORTRAIT</span>
              <p>Your supplied portrait is cropped into a square cobalt-framed image, sized for a compact email signature.</p>
            </article>
            <article className={styles.annotation}>
              <span className={styles.annotationIndex}>C / NEXT STEP</span>
              <p>The approved direction now has table-based, inline-styled HTML ready to copy or paste into an email editor.</p>
            </article>
          </div>
        </section>

        <CopyHtmlPanel html={signatureHtml} plainText={signaturePlainText} />

        <footer className={styles.footer}>
          <span>VISUAL MOCKUP + EMAIL-SAFE HTML</span>
          <a href="/">RETURN TO PORTFOLIO <Icon name="arrow" /></a>
        </footer>
      </div>
    </main>
  );
}
