import { Link } from 'react-router'
import { Logo } from '../common/Logo'
import { mainNavigation } from '../../data/navigation'
import { services } from '../../data/services'
import { siteConfig, CONTACT_PLACEHOLDER } from '../../data/site'

function FooterColumn({ title, children }) {
  return (
    <div>
      <h2 className="eyebrow mb-5 text-white/50">{title}</h2>
      <ul className="flex flex-col gap-3 text-sm">{children}</ul>
    </div>
  )
}

const footerLinkClass = 'text-on-dark transition-colors hover:text-white'

export function Footer() {
  const year = new Date().getFullYear()
  const { contact, socials } = siteConfig
  const contactRows = [
    { label: 'Email', value: contact.email, href: contact.email && `mailto:${contact.email}` },
    { label: 'Phone', value: contact.phone, href: contact.phone && `tel:${contact.phone.replace(/\s/g, '')}` },
    { label: 'Office', value: contact.address },
  ]

  return (
    <footer className="bg-navy text-white">
      <div className="container-page">
        <div className="grid gap-12 border-b border-white/10 py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
          <div className="lg:col-span-4">
            <Logo inverted />
            <p className="mt-6 max-w-xs leading-relaxed text-on-dark">{siteConfig.tagline}</p>
            <Link
              to="/careers"
              className="mt-8 inline-flex items-center gap-3 rounded-md border border-white/15 px-4 py-3 text-sm transition-colors hover:border-white/40"
            >
              <span className="size-1.5 rounded-full bg-electric" aria-hidden="true" />
              <span className="text-on-dark">
                Internship applications <span className="font-medium text-white">open</span>
              </span>
            </Link>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
            <FooterColumn title="Company">
              {mainNavigation.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className={footerLinkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </FooterColumn>

            <FooterColumn title="Services">
              {services.map((service) => (
                <li key={service.id}>
                  <Link to={`/services#${service.id}`} className={footerLinkClass}>
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </FooterColumn>

            <FooterColumn title="Contact">
              {contactRows.map((row) => (
                <li key={row.label} className="flex flex-col gap-0.5">
                  <span className="text-xs text-white/50">{row.label}</span>
                  {row.value ? (
                    row.href ? (
                      <a href={row.href} className={footerLinkClass}>
                        {row.value}
                      </a>
                    ) : (
                      <span className="text-on-dark">{row.value}</span>
                    )
                  ) : (
                    <span className="text-white/40 italic">{CONTACT_PLACEHOLDER}</span>
                  )}
                </li>
              ))}
              <li className="pt-1">
                <Link to="/contact" className="font-medium text-electric transition-colors hover:text-white">
                  Send an enquiry
                </Link>
              </li>
            </FooterColumn>
          </div>
        </div>

        <div className="flex flex-col gap-6 py-8 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="text-white/50">
            {'© '}
            {year} {siteConfig.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2" aria-label="Social media">
            {socials.map((social) => (
              <li key={social.label}>
                {social.href ? (
                  <a href={social.href} target="_blank" rel="noopener noreferrer" className={footerLinkClass}>
                    {social.label}
                  </a>
                ) : (
                  <span className="cursor-default text-white/35" title="Profile link coming soon">
                    {social.label}
                    <span className="sr-only"> (coming soon)</span>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
