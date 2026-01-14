import Header from '@/components/homepage/Header'
import HeroCarousel from '@/components/homepage/HeroCarousel'
import ProductGrid from '@/components/homepage/ProductGrid'
import Footer from '@/components/homepage/Footer'
import ChatWidget from '@/components/chat/ChatWidget'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroCarousel />
      <ProductGrid />
      <Footer />
      <ChatWidget />
    </main>
  )
}
