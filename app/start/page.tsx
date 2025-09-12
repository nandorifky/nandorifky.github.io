import Header from "@/components/landing-page/header"
import StartProject from "@/components/landing-page/start-project"
import Footer from "@/components/landing-page/footer"

export const metadata = {
  title: "Work With Me | Nando Rifky",
  description: "Get started with your SEO project by telling me about your business goals and scheduling a consultation.",
}

export default function StartPage() {
  return (
    <main className="min-h-screen bg-white dark:bg-[#111111]">
      <Header />
      <StartProject />
      <Footer />
    </main>
  )
}
