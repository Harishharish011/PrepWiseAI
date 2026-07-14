import {
  HeroSection,
  FeaturesSection,
  HowItWorksSection,
  PricingSection,
  TestimonialsSection,
  FAQSection,
  CategoriesSection,
  AICapabilitiesSection,
  CTASection,
} from '@/components/sections'
import { AIBackground } from '@/components/background'

export default function LandingPage() {
  return (
    <>
      <AIBackground />
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <CategoriesSection />
      <AICapabilitiesSection />
      <TestimonialsSection />
      <PricingSection />
      <FAQSection />
      <CTASection />
    </>
  )
}
