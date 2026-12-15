import ContactForm from "@/components/ContactForm";
import Footer from "@/components/layout/Footer";

export default function Contact() {
  return (
    <div className="min-h-screen pt-16">
      <section className="relative h-48 flex items-center justify-center bg-forest">
        <img src="https://images.unsplash.com/photo-1488085061387-422e29b40080?w=1600&h=400&fit=crop&auto=format" alt="" className="absolute inset-0 w-full h-full object-cover opacity-25" />
        <h1 className="relative font-display text-4xl font-bold text-white">Get in Touch</h1>
      </section>
      <main className="container mx-auto px-4 max-w-2xl py-16">
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
