import { Link } from "react-router-dom";
import { House, IdCard, Mail, MapPinned, MessageCircle, Phone } from "lucide-react";
import { CALL_HREF, CONTACT } from "../data";
import { Page } from "../components/Layout";
import { FadeIn, Reveal } from "../components/motion";
import { LeadForm, Newsletter } from "../components/forms";

const Card = ({ title, children, testId }) => (
  <div
    data-testid={testId}
    className="border border-[#1f3864] shadow-[3px_3px_6px_rgba(0,0,0,.15)] bg-white min-h-[230px] flex flex-col"
  >
    <p className="f-cafe tracking-[0.25em] text-lg px-6 pt-6">{title}</p>
    <div className="px-6 pb-6 pt-3 flex-1 flex flex-col">{children}</div>
  </div>
);

const MapCard = ({ title, q, address, testId }) => (
  <Card title={title} testId={testId}>
    <p className="text-sm text-[var(--muted)]">{address}</p>
    <iframe
      title={title}
      loading="lazy"
      className="mt-4 w-full flex-1 min-h-[150px] grayscale border-0"
      src={`https://www.google.com/maps?q=${encodeURIComponent(q)}&output=embed`}
    />
  </Card>
);

const Line = ({ icon: Icon, children, href, testId }) => (
  <a
    href={href}
    data-testid={testId}
    className="flex items-center gap-3 py-2 text-sm hover:underline underline-offset-4"
  >
    <Icon size={16} /> {children}
  </a>
);

export default function Contact() {
  return (
    <Page testId="contact-page">
      <section className="px-6 sm:px-10 lg:px-10 pb-16">
        <FadeIn as="h1" delay={0.1} className="f-cafe tracking-[0.3em] text-2xl mt-4 lg:pl-4">
          Contact us
        </FadeIn>

        <div className="mt-10 grid lg:grid-cols-[110px_1fr_1fr] gap-6 lg:gap-x-12 lg:gap-y-6 items-start max-w-[1200px]">
          <MapPinned className="hidden lg:block mt-6" size={84} strokeWidth={1.2} color="#3a3a3a" />
          <Reveal>
            <MapCard
              testId="contact-trichy"
              title="Trichy Location"
              q="Tiruchirappalli, Tamil Nadu"
              address={`Main office · ${CONTACT.trichy}`}
            />
          </Reveal>
          <Reveal delay={0.1}>
            <MapCard
              testId="contact-chennai"
              title="Chennai Location"
              q="Chennai, Tamil Nadu"
              address={`Branch office · ${CONTACT.chennai}`}
            />
          </Reveal>

          <IdCard className="hidden lg:block mt-6" size={84} strokeWidth={1.2} color="#3a3a3a" />
          <Reveal delay={0.15}>
            <Card title="Contact Details" testId="contact-details">
              <Line icon={Phone} href={CALL_HREF} testId="contact-phone">
                {CONTACT.phone}
              </Line>
              <Line
                icon={MessageCircle}
                href={CONTACT.whatsapp ? `https://wa.me/${CONTACT.whatsapp}` : "#enquiry"}
                testId="contact-whatsapp"
              >
                WhatsApp [number]
              </Line>
              <Line
                icon={Mail}
                href={CONTACT.email.startsWith("[") ? "#enquiry" : `mailto:${CONTACT.email}`}
                testId="contact-email"
              >
                {CONTACT.email}
              </Line>
              <p className="text-xs text-[var(--muted)] mt-2">{CONTACT.hours}</p>
            </Card>
          </Reveal>

          <Reveal delay={0.2} className="lg:pt-2">
            <div id="enquiry">
              <p className="f-cafe uppercase tracking-[0.3em] text-xs text-[var(--muted)]">
                Send an enquiry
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
            className="flex flex-col items-center text-[10px] f-cafe tracking-wider hover:-translate-y-1 transition-transform"
          >
            <span className="border border-black p-1.5">
              <House size={20} strokeWidth={1.4} />
            </span>
            HOME
          </Link>
        </div>
      </section>
    </Page>
  );
}
