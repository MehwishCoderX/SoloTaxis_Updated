import { Icon } from "@iconify/react";
import Button from "../../shared/ui/button";
import GooglePlayBadge from "../../assets/google-playstore-android-app.webp";
import AppStoreBadge from "../../assets/soloTaxis-ios-app.webp";
import Footerlogo from  "../../assets/logo-footer.png";
import { APP_STORE_URL, BRAND_NAME, FACEBOOK_URL, GOOGLE_PLAY_URL, INSTAGRAM_URL, PHONE_DISPLAY, PHONE_RAW } from "../constants/brand";
import { NAV_LINKS } from "../constants/navigation";

const CURRENT_YEAR = new Date().getFullYear();

const SERVICES = [
  "Ride",
  "Reserve",
  "Airport Transfers",
  "Corporate",
  "Courier",
  "Events & Tours",
];

/** Legal / policy links in bottom bar */
const LEGAL_LINKS = [
  { label: "Privacy policy", href: "/privacy" },
  { label: "Terms of service", href: "/terms" },
];

/** Social media channels */
const SOCIAL_LINKS = [
  {
    label: `${BRAND_NAME} on Facebook`,
    href: FACEBOOK_URL,
    icon: "ph:facebook-logo",
  },
  {
    label: `${BRAND_NAME} on X (Twitter)`,
    href: "https://x.com/solotaxis",
    icon: "ph:x-logo",
  },
  {
    label: `${BRAND_NAME} on Instagram`,
    href: INSTAGRAM_URL,
    icon: "ph:instagram-logo",
  },
  {
    label: `${BRAND_NAME} on LinkedIn`,
    href: "https://linkedin.com/company/solotaxis",
    icon: "ph:linkedin-logo",
  },
];

// ─── Sub-components ───────────────────────────────────────────────────────────



/** Quick links — matches header navigation */
function QuickLinks() {
  return (
    <div>
      <h3
        className="font-display focus-visible:outline-none focus-visible:ring-2"
        style={{
          color: "var(--footer-text-muted)",
          fontSize: "14px",
          letterSpacing: "0.1em",
          fontWeight: 600,
          textTransform: "uppercase",
          marginBottom: "var(--space-4)",
        }}
      >
        Quick links
      </h3>
      <ul role="list" className="flex flex-col" style={{ gap: "var(--space-2_5)" }}>
        {NAV_LINKS.map(({ label, href }) => (
          <li key={href}>
            <a
              href={href}
              className="footer-link transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Services offered — displayed as bullet points */
function ServicesList() {
  return (
    <div>
      <h3
        className="font-display focus-visible:outline-none focus-visible:ring-2"
        style={{
          color: "var(--footer-text-muted)",
          fontSize: "14px",
          letterSpacing: "0.1em",
          fontWeight: 600,
          textTransform: "uppercase",
          marginBottom: "var(--space-4)",
        }}
      >
        Our Services
      </h3>
      <ul role="list" className="footer-services">
        {SERVICES.map((service) => (
          <li key={service}>{service}</li>
        ))}
      </ul>
    </div>
  );
}

/** Social icon button */
function SocialButton({ label, href, icon }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex items-center justify-center border transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
      style={{
        width: "var(--footer-social-size)",
        height: "var(--footer-social-size)",
        borderColor: "var(--footer-social-border)",
        color: "var(--footer-social-icon)",
        borderRadius: "var(--radius-lg)",
        backgroundColor: "transparent",
        "--tw-ring-color": "white",
        "--tw-ring-offset-color": "var(--footer-bg)"
      }}
      onMouseEnter={(e) => {
        e.target.style.borderColor = "var(--footer-social-border-hover)";
        e.target.style.backgroundColor = "var(--footer-social-bg-hover)";
        e.target.style.color = "var(--footer-social-hover)";
      }}
      onMouseLeave={(e) => {
        e.target.style.borderColor = "var(--footer-social-border)";
        e.target.style.backgroundColor = "transparent";
        e.target.style.color = "var(--footer-social-icon)";
      }}
    >
      <Icon icon={icon} width={15} height={15} aria-hidden="true" />
    </a>
  );
}



// ─── Main Footer ──────────────────────────────────────────────────────────────

export default function Footer() {
  return (
    <footer
      role="contentinfo"
      className=""
      style={{ backgroundColor: "var(--footer-bg)", fontFamily: "var(--sans)" }}
    >

      {/* ── Top row: Logo + App store buttons ── */}
      <div
        className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between border-b"
        style={{
          padding: "var(--space-14) var(--space-8)",
          gap: "var(--space-8)",
          borderColor: "var(--footer-border)"
        }}
      >
       <img src={Footerlogo} alt={`${BRAND_NAME} logo`} className="h-22" />
        <div
          className="flex flex-col sm:flex-row"
          style={{ gap: "var(--space-3)" }}
          aria-label={`Download the ${BRAND_NAME} app`}
        >
            <div className="flex flex-wrap items-center justify-center gap-3">
          <a href={GOOGLE_PLAY_URL}>
            <img src={GooglePlayBadge} alt="Google Play" className="h-14" />
          </a>
          <a href={APP_STORE_URL}>
            <img src={AppStoreBadge} alt="App Store" className="h-14" />
          </a>
        </div>

        </div>
      </div>

      {/* ── Services ── */}
      <section
        aria-label="Services and quick links"
        className="max-w-6xl mx-auto footer-info-grid"
        style={{
          padding: "var(--space-10) var(--space-8)",
          borderBottom: "1px solid var(--footer-border)",
        }}
      >
        <ServicesList />
        <QuickLinks />
      </section>

      {/* ── Bottom bar: copyright + legal + social ── */}
      <div className="footer-copyright-bar">
      <div
        className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between flex-wrap"
        style={{
          padding: "var(--space-6) var(--space-8)",
          gap: "var(--space-4)"
        }}
      >

        {/* Copyright */}
        <p style={{ color: "var(--footer-text-muted)", fontSize: "var(--text-footer-legal)" }}>
          &copy; {CURRENT_YEAR} {BRAND_NAME} Ltd. All rights reserved.
        </p>

        {/* Legal links */}
        <nav
          aria-label="Legal links"
          className="flex flex-wrap justify-center"
          style={{ columnGap: "var(--space-5)", rowGap: "var(--space-1)" }}
        >
          {LEGAL_LINKS.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              className="transition-colors duration-150 focus-visible:outline-none focus-visible:ring-1 rounded-sm"
              style={{
                color: "var(--footer-text-muted)",
                fontSize: "var(--text-footer-legal)",
                borderRadius: "var(--radius-sm)"
              }}
              onMouseEnter={(e) => (e.target.style.color = "var(--footer-text-hover)")}
              onMouseLeave={(e) => (e.target.style.color = "var(--footer-text-muted)")}
            >
              {label}
            </a>
          ))}
        </nav>

        {/* Social icons */}
        <div
          aria-label="Social media"
          className="flex"
          style={{ gap: "var(--space-2)" }}
        >
          {SOCIAL_LINKS.map((social) => (
            <SocialButton key={social.href} {...social} />
          ))}
        </div>

      </div>
      </div>
    </footer>
  );
}

