export interface NavItem {
  text: string
  link: string
}

export interface HeaderContent {
  icon: string
  text: string
  navItems: NavItem[]
}

export interface HeroContent {
  headline: string
  headlineAccent: string
  subheadline: string
  ctaText: string
  ctaLink: string
  backgroundSvg: string
}

export interface FeatureItem {
  icon: string
  title: string
  description: string
}

export interface FeaturesContent {
  headline: string
  subheadline?: string
  items: FeatureItem[]
}

export interface ProductItem {
  icon: string
  imageUrl?: string
  title: string
  buttonText: string
  buttonLink: string
}

export interface ProductsShowcaseContent {
  headline: string
  items: ProductItem[]
}

// Gra osadzana na własnej trasie (np. /schools-out) przez iframe.
// `src` to URL wdrożenia gry (GitHub Pages) — źródłem prawdy jest repo gry,
// landing page tylko je osadza.
export interface Game {
  slug: string
  title: string
  src: string
  imageUrl?: string
}

export interface GamesContent {
  items: Game[]
}

// Pasek faktów o studiu (issue #101): żadnych wymyślonych opinii ani ocen —
// tylko weryfikowalne liczby (gry / aplikacje / projekty open-source).
export interface SocialProofFact {
  icon: string
  value: string
  label: string
}

export interface SocialProofContent {
  headline: string
  facts: SocialProofFact[]
  ctaText: string
  ctaLink: string
  ctaIcon: string
}

export interface FAQItem {
  question: string
  answer: string
}

export interface FAQCategory {
  name: string
  items: FAQItem[]
}

export interface FAQContent {
  headline: string
  categories?: FAQCategory[]
  items?: FAQItem[] // Keep for backward compatibility
}

export interface FooterLink {
  text: string
  url: string
}

export interface FooterColumn {
  title: string
  links: FooterLink[]
}

export interface SocialMediaLink {
  icon: string
  url: string
}

export interface FooterContent {
  columns: FooterColumn[]
  socialMedia: SocialMediaLink[]
  copyright: string
  copyrightLink: string
  copyrightReserve: string
}

// Kształt po decyzjach ownera (2026-12-15): bez podtytułu i cytatu —
// zamykające CTA to trzy przyciski produktowe z tablicy `ctas`.
export interface GoodBuyCta {
  text: string
  link: string
}

export interface GoodBuySection {
  rating: number
  headline: string
  ctas: GoodBuyCta[]
}

export interface ContentData {
  header: HeaderContent
  hero: HeroContent
  features: FeaturesContent
  productsShowcase: ProductsShowcaseContent
  games: GamesContent
  socialProof: SocialProofContent
  faq: FAQContent
  footer: FooterContent
  goodBuy: GoodBuySection
}
