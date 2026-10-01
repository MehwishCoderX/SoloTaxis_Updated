import { Icon } from "@iconify/react";
import { Link } from "react-router-dom";
import { PHONE_DISPLAY, PHONE_RAW } from "../../shared/constants/brand";

export default function AirportTransfer({ airport }) {
  return (
    <main className="bg-[var(--color-bg)]">
      <title>{`Sheffield to ${airport.name} Airport Transfers | Solo Taxis`}</title>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <section className="py-16 sm:py-20">
          <a href="/services#airports" className="inline-flex items-center gap-2 text-sm text-accent mb-8">
            <Icon icon="ph:arrow-left" aria-hidden="true" /> All popular airport routes
          </a>
          <div><span className="section-eyebrow mb-4">{airport.eyebrow}</span></div>
          <h1 className="section-heading max-w-4xl mb-5">
            Sheffield to <span className="text-accent">{airport.name}</span> Airport transfers
          </h1>
          <p className="text-muted text-lg leading-relaxed max-w-3xl">{airport.intro}</p>
          <div className="flex flex-wrap gap-3 mt-7">
            <Link to="/booking" className="btn-primary">Request this transfer</Link>
            <a href={`tel:${PHONE_RAW}`} className="btn-ghost">Call {PHONE_DISPLAY}</a>
          </div>
          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-12">
            {[["Airport", airport.airport], ["Typical journey", airport.journey], ["Route details", airport.details]].map(([label, value]) => (
              <div className="card p-6" key={label}>
                <dt className="text-muted text-sm">{label}</dt>
                <dd className="font-display font-semibold text-xl mt-2 text-[var(--color-text-primary)]">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section aria-label="Transfer details" className="grid grid-cols-1 md:grid-cols-2 gap-5 pb-16">
          {[[airport.planningTitle, airport.planning], ["Travel details", airport.travel]].map(([title, description]) => (
            <article key={title} className="card p-6">
              <h2 className="font-display font-semibold text-2xl uppercase mb-3">{title}</h2>
              <p className="text-muted leading-relaxed">{description}</p>
            </article>
          ))}
        </section>
        <section className="card p-6 sm:p-8 mb-20 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div>
            <h2 className="section-heading text-2xl mb-3">Ready to request your ride?</h2>
            <p className="text-muted leading-relaxed max-w-2xl">
              Enter your pickup location and {airport.name} Airport as your destination on our online booking page.
              Have your travel date, flight details, passenger and luggage numbers ready, or call the team to discuss your transfer.
              Pricing and availability are confirmed separately.
            </p>
          </div>
          <Link to="/booking" className="btn-primary shrink-0">Continue to booking</Link>
        </section>
      </div>
    </main>
  );
}
