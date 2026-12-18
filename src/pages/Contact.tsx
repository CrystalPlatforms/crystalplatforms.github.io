import { useState, FormEvent } from 'react'
import { IconBrandGithub, IconBrandX, IconBrandYoutube, IconLink, IconMail } from '@tabler/icons-react'
import { Alert, Backdrop, Card, CardBody, Container, FormField, Heading, Input, Loader, Text, Textarea } from '@crystalplatforms/creu'
import { usePageMeta } from '../hooks/usePageMeta'

// Formspree endpoint - zastąp swoim
const FORMSPREE_ENDPOINT = "https://formspree.io/f/xvgzwpqk"

// Przycisk „Send Message" — jeden akcent strony, pełna szerokość kolumny.
const submitButtonClass =
  'creu-button creu-button--accent h-12 w-full justify-center disabled:pointer-events-none disabled:opacity-50'

// Linki społecznościowe — standard creu-button, wysokość 48px jak przyciski
// akcji na stronach produktowych (korekta ownera).
const socialLinkClass = 'creu-button creu-button--bordered h-12 justify-start px-4'

/**
 * Contact w szacie Creu (faza 8 — issue #104). Logika wysyłki 1:1 jak przed
 * fazą: ten sam endpoint Formspree, ta sama walidacja i stany (idle/success/
 * error), te same komunikaty; cele linków social bez zmian.
 */
export function Contact() {
  // Meta per trasa (faza 10).
  usePageMeta(
    'Contact Us — Get in Touch With Our Team',
    'Questions, feedback or a bug to report? Reach the CrystalPlatforms team on X, YouTube, GitHub or Taplink — or send us a message straight from this page.',
  )

  const [formData, setFormData] = useState({
    email: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('idle')

    // Podstawowa walidacja
    if (!formData.email || !formData.subject || !formData.message) {
      setSubmitStatus('error')
      setIsSubmitting(false)
      return
    }

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      })

      if (response.ok) {
        setSubmitStatus('success')
        setFormData({ email: '', subject: '', message: '' }) // Czyszczenie formularza
      } else {
        throw new Error('Failed to send message')
      }
    } catch (error) {
      console.error('Error sending message:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="flex-grow">
      {/* Nakładka wysyłki — Creu Backdrop + Loader zamiast ręcznego overlaya. */}
      {isSubmitting && (
        <Backdrop open blur className="flex items-center justify-center">
          <Card variant="raised" className="w-auto">
            <CardBody className="flex flex-col items-center gap-4">
              <Loader size="lg" aria-label="Sending message" />
              <Text tone="muted" className="font-medium">Sending message...</Text>
            </CardBody>
          </Card>
        </Backdrop>
      )}

      <Container maxWidth="lg" padding="lg">
        <div className="py-12 sm:py-16">
          <Heading level={1} className="text-4xl sm:text-5xl">
            Contact Us
          </Heading>

          <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-2">
            {/* Informacje kontaktowe */}
            <div>
              <Heading level={2} className="text-2xl">
                Get in Touch
              </Heading>

              <div className="mt-6 flex max-w-xs flex-col gap-3">
                {/* Zestaw linków 1:1 z ikonami social w stopce (X, YouTube,
                    GitHub, Taplink) — te same cele wszędzie, bez powtórzeń.
                    Etykieta „X" zastępuje dawny artefakt „IconX" (decyzja ownera). */}
                <a
                  href="https://x.com/CrystalStudio02"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={socialLinkClass}
                >
                  <IconBrandX aria-hidden="true" className="h-5 w-5" />
                  X
                </a>

                <a
                  href="https://www.youtube.com/@CrystalStudio2"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={socialLinkClass}
                >
                  <IconBrandYoutube aria-hidden="true" className="h-5 w-5" />
                  YouTube
                </a>

                <a
                  href="https://github.com/CrystalPlatforms"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={socialLinkClass}
                >
                  <IconBrandGithub aria-hidden="true" className="h-5 w-5" />
                  GitHub
                </a>

                <a
                  href="https://crystal.taplink.site"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={socialLinkClass}
                >
                  <IconLink aria-hidden="true" className="h-5 w-5" />
                  All services
                </a>
              </div>
            </div>

            {/* Formularz kontaktowy */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              {submitStatus === 'success' && (
                <Alert variant="success">Message sent successfully!</Alert>
              )}

              {submitStatus === 'error' && (
                <Alert variant="destructive">
                  {!formData.email || !formData.subject || !formData.message
                    ? 'Please fill in all fields'
                    : 'Error sending message. Please try again.'}
                </Alert>
              )}

              <FormField label="Email" required>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  placeholder="your@email.com"
                  required
                />
              </FormField>

              <FormField label="Subject" required>
                <Input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData(prev => ({ ...prev, subject: e.target.value }))}
                  placeholder="How can we help?"
                  required
                />
              </FormField>

              <FormField label="Message" required>
                <Textarea
                  value={formData.message}
                  onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                  rows={6}
                  placeholder="Your message..."
                  required
                />
              </FormField>

              <button type="submit" disabled={isSubmitting} className={submitButtonClass}>
                <IconMail aria-hidden="true" className="h-5 w-5" />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </Container>
    </main>
  )
}
