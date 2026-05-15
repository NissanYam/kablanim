import { Benefits } from './components/Benefits/Benefits'
import { FAQ } from './components/FAQ/FAQ'
import { Footer } from './components/Footer/Footer'
import { Hero } from './components/Hero/Hero'
import { Header } from './components/layout/Header'
import { Process } from './components/Process/Process'
import { Testimonials } from './components/Testimonials/Testimonials'
import { ContentErrorScreen, LoadingScreen } from './components/ui/LoadingScreen'
import { ContentProvider, useContent } from './context/ContentContext'

function LandingPage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Benefits />
        <Process />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
    </>
  )
}

function AppContent() {
  const { loading, error, reload } = useContent()

  if (loading) {
    return <LoadingScreen />
  }

  if (error) {
    return <ContentErrorScreen message={error} onRetry={reload} />
  }

  return <LandingPage />
}

function App() {
  return (
    <ContentProvider>
      <AppContent />
    </ContentProvider>
  )
}

export default App
