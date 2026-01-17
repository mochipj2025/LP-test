import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Profile } from "@/components/sections/Profile";
import { Portfolio } from "@/components/sections/Portfolio";
import { Social } from "@/components/sections/Social";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground font-sans selection:bg-accent/30 selection:text-primary">
      <Header />
      <Hero />
      <Profile />
      <Portfolio />
      <Social />
      <Footer />
    </main>
  );
}
