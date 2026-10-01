import { Icon } from "@iconify/react";
import { Link } from "react-router-dom";
import { airports } from "../airports/airports";
import { servicesContent as content } from "./services";

export default function ServicesPage() {
  return (
    <main className="bg-[var(--color-bg)]">
      <title>Our Services | Solo Taxis Sheffield</title>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <section className="pt-16 sm:pt-20 pb-12">
          <span className="section-eyebrow mb-4">{content.eyebrow}</span>
          <h1 className="section-heading mb-5">{content.title}</h1>
          <p className="text-muted text-lg leading-relaxed max-w-3xl">{content.intro}</p>
          <Link to="/booking" className="btn-primary mt-7">Request a booking</Link>
        </section>
        <section className="card p-6 sm:p-8 mb-8" aria-labelledby="promise-heading">
          <h2 id="promise-heading" className="section-eyebrow mb-4">Our promise</h2>
          <p className="font-display font-semibold text-xl sm:text-2xl leading-relaxed">{content.promise}</p>
        </section>
        <section aria-label="Our services" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 pb-20">
          {content.services.map((service) => (
            <article key={service.title} className="service-card">
              <span className="text-accent text-xs font-semibold uppercase tracking-wide">{service.category}</span>
              <h2 className="font-display font-semibold text-xl uppercase mt-3 mb-2">{service.title}</h2>
              <p className="text-muted text-sm leading-[1.7]">{service.description}</p>
            </article>
          ))}
        </section>
        <section aria-labelledby="assurance-heading" className="pb-20">
          <h2 id="assurance-heading" className="section-heading mb-8">Why Choose Solo Taxis?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {content.assurances.map((assurance) => (
              <article key={assurance} className="card p-6 flex items-center gap-3">
                <Icon icon="ph:check-circle-fill" width={28} className="text-accent shrink-0" aria-hidden="true" />
                <h3 className="font-display font-semibold text-lg">{assurance}</h3>
              </article>
            ))}
          </div>
        </section>
        <section id="airports" aria-labelledby="airports-heading" className="pb-20 scroll-mt-28">
          <span className="section-eyebrow mb-4">Airport transfers</span>
          <h2 id="airports-heading" className="section-heading mb-8">Popular airport routes</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {airports.map((airport) => (
              <Link key={airport.slug} to={`/${airport.slug}`} className="service-card group">
                <Icon icon="ph:airplane-takeoff" width={32} className="text-accent mb-4" aria-hidden="true" />
                <h3 className="font-display font-semibold text-xl uppercase mb-2">{airport.airport}</h3>
                <p className="text-muted text-sm">Sheffield airport transfers</p>
                <span className="inline-flex items-center gap-2 text-accent text-sm mt-5">View route <Icon icon="ph:arrow-right" aria-hidden="true" /></span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
