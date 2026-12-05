import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import WhatsAppChatButton from "@/components/WhatsAppChatButton";

// Layout for the inner pages (services, products, case studies, about, contact).
export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <Navigation />
      <main id="main-content" className="min-w-0 flex-grow" tabIndex={-1}>
        {children}
      </main>
      <Footer />
      <WhatsAppChatButton />
    </>
  );
}
