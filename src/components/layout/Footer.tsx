import { useContentData } from '../../hooks/useContentData'
import { ContentData } from '../../types/content'
import { getIconComponent } from '../../utils/helpers'
import { Container, Separator } from '@crystalplatforms/creu'
import { Link } from 'react-router'

const footerLinkClass =
  'text-creu-fg-muted transition-colors duration-200 hover:text-creu-fg'

/**
 * Stopka w szacie Creu (faza redesignu — issue #101). Kolumny linków z treści
 * (w tym Legal → Privacy Policy i Terms of Service), ikony social media,
 * copyright. Treść 1:1 z content.json — cele linków bez zmian.
 */
export function Footer() {
  const { footer } = useContentData() as ContentData

  if (!footer) return null

  return (
    <footer className="border-t border-creu-border bg-creu-bg">
      <Container maxWidth="xl" padding="lg">
        <div className="py-12 lg:py-16">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {footer.columns.map((column, index) => (
              <div key={index}>
                <h3 className="text-sm font-medium tracking-wide text-creu-fg uppercase">
                  {column.title}
                </h3>
                <ul className="mt-4 space-y-3">
                  {column.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      {link.url ? (
                        link.url.startsWith('/') ? (
                          <Link to={link.url} className={footerLinkClass}>
                            {link.text}
                          </Link>
                        ) : (
                          <a
                            href={link.url}
                            className={footerLinkClass}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {link.text}
                          </a>
                        )
                      ) : (
                        <span className="text-creu-fg-muted/50">{link.text}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <Separator className="my-8" />

          <div className="md:flex md:items-center md:justify-between">
            <div className="flex space-x-6 md:order-2">
              {footer.socialMedia.map((item, index) => {
                const IconComponent = getIconComponent(item.icon)
                return (
                  <a
                    key={index}
                    href={item.url}
                    className="creu-icon-button creu-icon-button--plain creu-icon-button--sm"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="sr-only">{item.icon}</span>
                    <IconComponent aria-hidden="true" className="h-5 w-5" />
                  </a>
                )
              })}
            </div>
            <p className="mt-8 text-creu-fg-muted md:mt-0 md:order-1">
              {`© 2023-${new Date().getFullYear()}  `}
              {footer.copyrightLink.startsWith('/') ? (
                <Link to={footer.copyrightLink} className="hover:text-creu-fg">
                  {footer.copyright}
                </Link>
              ) : (
                <a
                  href={footer.copyrightLink}
                  className="hover:text-creu-fg"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {footer.copyright}
                </a>
              )}{' '}
              {footer.copyrightReserve}
            </p>
          </div>
        </div>
      </Container>
    </footer>
  )
}
