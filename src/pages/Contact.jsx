import { Link } from 'react-router'
import { Mail, Phone, MapPin, Clock, ArrowRight } from 'lucide-react'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { PageHero } from '../components/common/PageHero'
import { ContactForm } from '../components/forms/ContactForm'
import { siteConfig, CONTACT_PLACEHOLDER } from '../data/site'

const contactRows = [
  { key: 'email', label: 'Email', icon: Mail, href: (v) => `mailto:${v}` },
  { key: 'phone', label: 'Phone', icon: Phone, href: (v) => `tel:${v.replace(/\s/g, '')}` },
  { key: 'address', label: 'Office', icon: MapPin },
  { key: 'hours', label: 'Business hours', icon: Clock },
]

const nextSteps = [
  'We review your requirements and the context you share.',
  'We follow up to clarify goals, scope, and constraints.',
  'We propose an approach, timeline, and next steps.',
]

function ContactDetails() {
  return (
    <aside className="flex flex-col gap-10" aria-label="Contact information">
      <div>
        <h2 className="eyebrow text-royal">Contact details</h2>
        <dl className="mt-5 border-t border-line">
          {contactRows.map(({ key, label, icon: Icon, href }) => {
            const value = siteConfig.contact[key]
            return (
              <div key={key} className="flex items-start gap-4 border-b border-line py-5">
                <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-royal" />
                <div>
                  <dt className="text-sm text-muted">{label}</dt>
                  <dd className="mt-1 font-medium text-ink">
                    {value ? (
                      href ? (
                        <a href={href(value)} className="hover:text-royal">
                          {value}
                        </a>
                      ) : (
                        value
                      )
                    ) : (
                      <span className="text-muted italic">{CONTACT_PLACEHOLDER}</span>
                    )}
                  </dd>
                </div>
              </div>
            )
          })}
        </dl>
      </div>

      <div className="rounded-xl bg-navy p-7 text-white">
        <h2 className="text-lg font-bold">What happens next</h2>
        <ol className="mt-5 space-y-4">
          {nextSteps.map((step, index) => (
            <li key={step} className="grid grid-cols-[1.75rem_1fr] gap-3 text-sm leading-relaxed text-on-dark">
              <span className="font-mono text-electric">0{index + 1}</span>
              {step}
            </li>
          ))}
        </ol>
      </div>

      <div className="border-t border-line pt-6">
        <p className="text-sm text-muted">Looking for an internship instead?</p>
        <Link to="/careers#apply" className="group mt-2 inline-flex items-center gap-1.5 font-display font-semibold text-royal hover:text-royal-dark">
          Apply on the Careers page
          <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </aside>
  )
}

export default function Contact() {
  useDocumentMeta({
    title: 'Contact Us | ARTechLabs',
    description:
      'Tell ARTechLabs about your data challenges, software ideas, or website requirements. Start a conversation with our team.',
  })

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's Talk About What You Want to Build."
        description="Tell us about your business requirements, data challenges, or software development ideas. Our team will be happy to understand your needs."
      />
      <section className="bg-canvas py-20 lg:py-28" aria-label="Contact form">
        <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <ContactForm />
          </div>
          <div className="lg:col-span-4">
            <ContactDetails />
          </div>
        </div>
      </section>
    </>
  )
}
