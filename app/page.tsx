import { HeroSection } from "@/components/hero-section"
import { ScraperForm } from "@/components/scraper-form"

export default function Home() {
  return (
    <section className="flex flex-col items-center justify-center h-[calc(100vh-6rem)] px-4">
      <HeroSection
        title="Scrape Your Site"
        description="Enter any URL and get the scraped content in seconds. Fast, reliable, and easy to use."
      />
      <ScraperForm />
    </section>
  )
}
