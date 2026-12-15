import { Compass, Heart, Globe } from "lucide-react";
import Footer from "@/components/layout/Footer";

export default function About() {
  return (
    <div className="min-h-screen pt-16">
      <section className="relative h-80 flex items-center">
        <img src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1920&h=600&fit=crop&auto=format&q=75" alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-forest-dark/75" />
        <div className="relative z-10 container mx-auto px-4 text-center">
          <p className="text-coral font-semibold tracking-widest uppercase text-sm mb-3">Our Mission</p>
          <h1 className="font-display text-5xl font-bold text-white mb-4">Travel Stories Deserve to Live Forever</h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">We're building the world's most beautiful platform for documenting and sharing authentic travel experiences.</p>
        </div>
      </section>
      <section className="py-20 bg-sand-light">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-coral font-semibold text-sm tracking-widest uppercase mb-3">Travel journals</p>
              <h2 className="font-display text-3xl font-bold text-forest mb-5">One day at a time</h2>
              <p className="text-foreground/75 leading-relaxed mb-4">A noodle shop near the station, the sound of cicadas in the park, a lesson in origami from a stranger. The smallest details of a trip can be the ones you want to keep.</p>
              <p className="text-foreground/75 leading-relaxed">Wanderlogue brings each day’s notes and photos together. Browse a destination, follow a route and see what travelers noticed along the way.</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {["https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=400&h=300&fit=crop&auto=format&q=75","https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=400&h=300&fit=crop&auto=format&q=75","https://images.unsplash.com/photo-1501854140801-50d01698950b?w=400&h=300&fit=crop&auto=format&q=75","https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400&h=300&fit=crop&auto=format&q=75"].map((src, i) => (
                <div key={i} className="rounded-xl overflow-hidden photo-zoom h-32"><img loading="lazy" src={src} alt="" className="w-full h-full object-cover" /></div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 bg-forest">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="font-display text-4xl font-bold text-sand text-center mb-10">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[{ icon: Heart, title: "Authentic Stories", desc: "We celebrate real, unfiltered travel experiences — the beautiful and the challenging." }, { icon: Globe, title: "Global Community", desc: "Travel breaks borders. We build bridges between cultures through shared stories." }, { icon: Compass, title: "Inspire Action", desc: "Every journal should leave readers booking their next flight." }].map(v => (
              <div key={v.title} className="bg-forest-light/30 border border-sand/10 rounded-2xl p-6 text-center">
                <v.icon className="w-8 h-8 text-coral mx-auto mb-3" />
                <h3 className="font-display text-lg font-bold text-sand mb-2">{v.title}</h3>
                <p className="text-sand/60 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
