import { Footer } from "./components/Footer"
import { Header } from "./components/Header"
import { HeroBanner } from "./components/HeroBanner"
import { Skills } from "./components/Skills"
import { navLinks, profile } from "./data/profile"

function App() {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <Header name={profile.name} links={navLinks} />
      <HeroBanner profile={profile} />
      <Skills heading="My Skills" />
      <Footer name={profile.name} email={profile.email} />
    </div>
  )
}

export default App
