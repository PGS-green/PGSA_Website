import { Link } from "react-router-dom";
import { House, IdCard, Mail, MapPinned, Phone } from "lucide-react";
import { EMAIL, OFFICES } from "../data";
import { Page } from "../components/Layout";
import { FadeIn, Reveal } from "../components/motion";
import { LeadForm, Newsletter } from "../components/forms";

const Card = ({ title, children, testId }) => (
  <div
    data-testid={testId}
    className="border border-[#1f3864] shadow-[3px_3px_6px_rgba(0,0,0,.15)] bg-white min-h-[230px] flex flex-col"
  >
    <p className="f-cafe tracking-[0.12em] sm:tracking-[0.25em] text-lg px-6 pt-6">{title}</p>
    <div className="px-6 pb-6 pt-3 flex-1 flex flex-col">{children}</div>
  </div>
);

const ContactLink = ({ icon: Icon, children, href, testId }) => (
  <a
    href={href}
    data-testid={testId}
    className="flex items-center gap-3 min-h-[44px] w-fit text-[15px] hover:underline underline-offset-4"
  >
    <Icon size={16} className="shrink-0" /> {children}
  </a>
);

const OfficeCard = ({ id, title, role, address, map }) => (
  <Card title={title} testId={`contact-${id}`}>
    <p className="text-sm text-[var(--muted)]">{role}</p>
    <address className="mt-1 not-italic text-[15px] leading-relaxed">{address}</address>
    <iframe
      title={`Map of the ${title}`}
      loading="lazy"
      className="mt-4 w-full flex-1 min-h-[200px] grayscale border-0"
      src={`https://www.google.com/maps?q=${encodeURIComponent(map)}&output=embed`}
    />
    <a
      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(map)}`}
      target="_blank"
      rel="noreferrer"
      className="mt-2 min-h-[44px] w-fit inline-flex items-center text-sm underline underline-offset-4"
    >
      Open in Google Maps
    </a>
  </Card>
);

export default function Contact() {
  return (
    <Page testId="contact-page">
      <section className="px-6 sm:px-10 lg:px-10 pb-16">
        <FadeIn as="h1" delay={0.1} className="f-cafe tracking-[0.3em] text-2xl mt-4 lg:pl-4">
          Contact Us
        </FadeIn>

        <div className="mt-10 grid lg:grid-cols-[110px_1fr_1fr] gap-6 lg:gap-x-12 lg:gap-y-6 items-start max-w-[1200px]">
          <MapPinned className="hidden lg:block mt-6" size={84} strokeWidth={1.2} color="#3a3a3a" />
          {OFFICES.map((o, i) => (
            <Reveal key={o.id} delay={0.1 * i} className="h-full [&>div]:h-full">
              <OfficeCard {...o} />
            </Reveal>
          ))}

          <IdCard className="hidden lg:block mt-6" size={84} strokeWidth={1.2} color="#3a3a3a" />
          <Reveal delay={0.15}>
            <Card title="Contact Details" testId="contact-details">
              {OFFICES.map((o) => (
                <div key={o.id} className="mb-3">
                  <p className="text-sm text-[var(--muted)]">{o.title}</p>
                  {o.phones.map((p) => (
                    <ContactLink key={p.tel} icon={Phone} href={`tel:${p.tel}`} testId={`contact-phone-${p.tel}`}>
                      {p.label}
                    </ContactLink>
                  ))}
                </div>
              ))}
              <p className="text-sm text-[var(--muted)]">Email</p>
              <ContactLink icon={Mail} href={`mailto:${EMAIL}`} testId="contact-email">
                {EMAIL}
              </ContactLink>
            </Card>
          </Reveal>

          <Reveal delay={0.2} className="lg:pt-2">
            <div id="enquiry">
              <p className="f-cafe uppercase tracking-[0.3em] text-xs text-[var(--muted)]">
                Send an Enquiry
              </p>
              <p className="f-bodoni text-3xl mt-2 mb-4">We&rsquo;ll call you back.</p>
              <LeadForm kind="contact" testId="contact-form" />
            </div>
          </Reveal>
        </div>

        <div className="mt-20 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-10">
          <Newsletter />
          <Link
            to="/"
            data-testid="contact-home-link"
            className="flex flex-col items-center text-xs p-2 -m-2 f-cafe tracking-wider hover:-translate-y-1 transition-transform"
          >
            <span className="border border-black p-1.5">
              <House size={20} strokeWidth={1.4} />
            </span>
            Home
          </Link>
        </div>
      </section>
    </Page>
  );
}
