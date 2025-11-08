import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Services } from "@/components/services"
import { Routes } from "@/components/routes"
import { Standards } from "@/components/standards"
import { InquiryForm } from "@/components/inquiry-form"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Services />
      <Routes />
      <Standards />
      <InquiryForm />
      <Footer />
    </main>
  )
}
