import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router'
import { Header } from './components/layout/Header'
import { ScrollToTop } from './components/layout/ScrollToTop'
import { ContentSkeleton } from './components/layout/ContentSkeleton'
import { ContentError } from './components/layout/ContentError'
import { useContentStatus } from './hooks/useContentData'
import { usePageMeta } from './hooks/usePageMeta'
import { HeroSection } from './components/home/HeroSection'
import { FeaturesSection } from './components/home/FeaturesSection'
import { ProductsShowcase } from './components/home/ProductsShowcase'
import { SocialProofSection } from './components/home/SocialProofSection'
import { FAQSection } from './components/home/FAQSection'
import { Footer } from './components/layout/Footer'
import { GoodBuySection } from './components/home/GoodBuySection'
import { Products } from './pages/Products'
import { PlayGame } from './pages/PlayGame'
import { Exsize } from './pages/Exsize'
import { Wspolniak } from './pages/Wspolniak'
import { AdmCli } from './pages/AdmCli'
import { Umux } from './pages/Umux'
import { Klepai } from './pages/Klepai'
import { Creu } from './pages/Creu'
import { Privacy } from './pages/Privacy'
import { Terms } from './pages/Terms'
import { GameGuide, GameGuidePage } from './pages/GameGuide'
import { FAQ } from './pages/FAQ'
import { Contact } from './pages/Contact'
import { NotFound } from './pages/NotFound'

function HomePage() {
  // Meta strony głównej (faza 10); opis — domyślny z usePageMeta.
  usePageMeta('Free Browser Games & Open-Source Apps')
  return (
    <>
      <main className="flex-grow">
        <HeroSection />
        <FeaturesSection />
        <ProductsShowcase />
        <SocialProofSection />
        <FAQSection />
        {/* GoodBuy zamyka stronę — ostatnie CTA przed stopką. */}
        <GoodBuySection />
      </main>
    </>
  )
}

// Trasy, na których renderujemy SAMĄ grę na pełnym ekranie (bez nagłówka/stopki).
const GAME_ROUTES = ['/schools-out', '/coin-collector', '/sprint-and-survive']

function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <Shell />
    </HashRouter>
  )
}

// Powłoka układu. Na trasach gier chowamy nagłówek i stopkę — gracz widzi tylko grę.
// Dopóki content.json się pobiera — skeleton w kształcie układu; po porażce —
// przyjazny błąd z retry (faza 1 redesignu Creu, issue #98).
function Shell() {
  const { pathname } = useLocation()
  const isGameRoute = GAME_ROUTES.includes(pathname)
  const { status, retry } = useContentStatus()

  if (status === 'loading') return <ContentSkeleton />
  if (status === 'error') return <ContentError onRetry={retry} />

  return (
    <div className="flex flex-col min-h-screen bg-creu-bg text-creu-fg font-sans">
      {!isGameRoute && <Header />}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<Products />} />
        <Route path="/schools-out" element={<PlayGame slug="schools-out" />} />
        <Route path="/coin-collector" element={<PlayGame slug="coin-collector" />} />
        <Route path="/sprint-and-survive" element={<PlayGame slug="sprint-and-survive" />} />
        <Route path="/games" element={<Navigate to="/products" replace />} />
        <Route path="/apps" element={<Navigate to="/products" replace />} />
        <Route path="/products/exsize" element={<Exsize />} />
        <Route path="/products/wspolniak" element={<Wspolniak />} />
        <Route path="/products/adm-cli" element={<AdmCli />} />
        <Route path="/products/umux" element={<Umux />} />
        <Route path="/products/klepai" element={<Klepai />} />
        <Route path="/products/creu" element={<Creu />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/game-guide" element={<GameGuide />} />
        <Route path="/game-guide/schools-out" element={<GameGuidePage game="schools-out" />} />
        <Route path="/game-guide/coin-collector" element={<GameGuidePage game="coin-collector" />} />
        <Route path="/game-guide/sprint-and-survive" element={<GameGuidePage game="sprint-and-survive" />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/contact" element={<Contact />} />
        {/* Catch-all: każda nieznana trasa trafia na stronę 404. */}
        <Route path="*" element={<NotFound />} />
      </Routes>
      {!isGameRoute && <Footer />}
    </div>
  )
}

export default App
