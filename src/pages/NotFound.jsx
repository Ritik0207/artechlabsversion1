import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { PageHero } from '../components/common/PageHero'
import { Button } from '../components/common/Button'

export default function NotFound() {
  useDocumentMeta({
    title: 'Page Not Found | ARTechLabs',
    description: 'The page you are looking for could not be found.',
  })

  return (
    <PageHero
      eyebrow="Error 404"
      title="This page could not be found."
      description="The link may be broken, or the page may have moved. Use the navigation above or return to the homepage."
      className="min-h-[70vh]"
    >
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button to="/" withArrow size="lg">
          Back to Home
        </Button>
        <Button to="/contact" variant="outline" size="lg">
          Contact Us
        </Button>
      </div>
    </PageHero>
  )
}
