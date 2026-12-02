import { useEffect } from 'react'
import WaveTicker from '@/components/WaveTicker'
import { usePageScroll } from '@/lib/scroll'
import AboutSection from '@/sections/AboutSection'
import GetAppSection from '@/sections/GetAppSection'
import HeroSection from '@/sections/HeroSection'
import PlaylistOrbitSection from '@/sections/PlaylistOrbitSection'
import StoriesSection from '@/sections/StoriesSection'

export default function HomePage() {
  usePageScroll()
  useEffect(() => {
    document.title = 'Almy — Listen to yourself'
  }, [])
  return (
    <>
      <HeroSection />
      <WaveTicker />
      <AboutSection />
      <PlaylistOrbitSection />
      <StoriesSection />
      <GetAppSection />
    </>
  )
}
