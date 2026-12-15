import { useRef } from "react";
import { Link } from "react-router-dom";
import { m, useScroll, useTransform } from "framer-motion";
import { ArrowRight, BookOpen, Share2, Globe, ChevronDown } from "lucide-react";
import lakeMobile from "@/assets/lake-mobile.avif";
import lakeWide from "@/assets/lake-wide.avif";
import lakeFallback from "@/assets/lake-wide.webp";
import { journals } from "@/data/journals";
import { destinations } from "@/data/destinations";
import ContactForm from "@/components/ContactForm";
import JournalCard from "@/components/JournalCard";
import Footer from "@/components/layout/Footer";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

export default function Index() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div className="min-h-screen">
      {/* ───── HERO ───── */}
      <section ref={heroRef} className="relative min-h-[100svh] py-24 bg-forest-dark flex items-center justify-center overflow-hidden">
        <m.div
          style={{ y: bgY }}
          className="absolute inset-0 z-0"
        >
          <picture>
            <source media="(max-width: 700px) and (orientation: portrait)" type="image/avif" srcSet={lakeMobile} />
            <source type="image/avif" srcSet={lakeWide} />
            <img
              src={lakeFallback}
              alt=""
              loading="eager"
              className="w-full h-full object-cover scale-110"
            />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-b from-forest-dark/60 via-forest/50 to-forest-dark/80" />
        </m.div>

        <m.div
          style={{ opacity }}
          className="relative z-10 text-center px-4 max-w-4xl mx-auto"
        >
          <m.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sand/15 border border-sand/30 text-sand text-sm mb-6 backdrop-blur-sm"
          >
            <span className="w-2 h-2 rounded-full bg-coral animate-pulse" />
            Travel journals from around the world
          </m.div>

          <m.h1
            className="font-display text-[clamp(2.25rem,9vw,3rem)] md:text-7xl font-bold text-white leading-tight mb-6"
          >
            Document Your Journey.
            <br />
            <span className="text-sand italic">Inspire the World.</span>
          </m.h1>

          <m.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-body leading-relaxed"
          >
            Explore a day in Kyoto, a road trip through Iceland or a quiet corner of Bali. Find ideas for your next trip in a traveler’s journal.
          </m.p>

          <m.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/register"
              className="px-8 py-4 bg-coral hover:bg-coral-dark rounded-2xl text-white font-semibold text-base transition-all shadow-coral hover:scale-105"
            >
              Start Your Journal
            </Link>
            <Link
              to="/explore"
              className="px-8 py-4 bg-white/15 hover:bg-white/25 border border-white/30 backdrop-blur-sm rounded-2xl text-white font-semibold text-base transition-all hover:scale-105"
            >
              Explore Stories
            </Link>
          </m.div>
        </m.div>

        {/* Scroll indicator */}
        <m.div
          style={{ opacity }}
          className="absolute bottom-4 md:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/60"
        >
          <span className="text-xs font-body tracking-widest uppercase">Scroll</span>
          <m.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
            <ChevronDown className="w-5 h-5" />
          </m.div>
        </m.div>
      </section>

      {/* ───── FEATURES ───── */}
      <section className="py-20 bg-sand-light">
        <div className="container mx-auto px-4">
          <m.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="text-center mb-14"
          >
            <m.p variants={fadeUp} className="text-coral font-semibold text-sm tracking-widest uppercase mb-3">
              Why Wanderlogue
            </m.p>
            <m.h2 variants={fadeUp} className="font-display text-4xl font-bold text-forest">
              Your Travel Story Deserves More
            </m.h2>
          </m.div>

          <m.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              {
                icon: BookOpen,
                title: "Create Journals",
                desc: "Keep day-by-day entries with dates, locations, moods and tags in this browser.",
                color: "from-forest to-forest-light",
              },
              {
                icon: Share2,
                title: "Share Stories",
                desc: "Send friends a link to a favorite travel story or an itinerary you want to try together.",
                color: "from-coral to-coral-dark",
              },
              {
                icon: Globe,
                title: "Discover the World",
                desc: "Browse journals from every corner of the planet. Filter by destination, trip type, and style to find stories that fuel your wanderlust.",
                color: "from-amber-500 to-orange-500",
              },
            ].map((f, i) => (
              <m.div
                key={i}
                variants={fadeUp}
                className="bg-white rounded-2xl p-8 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-2 group"
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-5 shadow-lg`}>
                  <f.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-display text-xl font-bold text-forest mb-3">{f.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
              </m.div>
            ))}
          </m.div>
        </div>
      </section>

      {/* ───── TRENDING DESTINATIONS ───── */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <m.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="flex items-end justify-between mb-12"
          >
            <div>
              <m.p variants={fadeUp} className="text-coral font-semibold text-sm tracking-widest uppercase mb-2">
                Trending Now
              </m.p>
              <m.h2 variants={fadeUp} className="font-display text-4xl font-bold text-forest">
                Destinations Calling
              </m.h2>
            </div>
            <m.div variants={fadeUp}>
              <Link to="/destinations" className="text-forest font-semibold text-sm flex items-center gap-1 hover:text-coral transition-colors">
                View All <ArrowRight className="w-4 h-4" />
              </Link>
            </m.div>
          </m.div>

          <m.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
          >
            {destinations.slice(0, 6).map((dest) => (
              <m.div key={dest.id} variants={fadeUp}>
                <Link
                  to={`/destinations/${dest.id}`}
                  className="group block rounded-2xl overflow-hidden relative photo-zoom h-48 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
                >
                  <img loading="lazy" decoding="async" src={dest.coverPhoto.replace("w=800&h=600", "w=480&h=400")} alt={dest.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 gradient-card" />
                  <div className="absolute bottom-0 left-0 right-0 p-3">
                    <p className="text-xl">{dest.flag}</p>
                    <p className="text-white font-display font-bold text-sm">{dest.name}</p>
                    <p className="text-sand/80 text-xs">{dest.journalCount.toLocaleString()} journals</p>
                  </div>
                </Link>
              </m.div>
            ))}
          </m.div>
        </div>
      </section>

      {/* ───── FEATURED JOURNALS ───── */}
      <section className="py-20 bg-sand-light">
        <div className="container mx-auto px-4">
          <m.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="flex items-end justify-between mb-12"
          >
            <div>
              <m.p variants={fadeUp} className="text-coral font-semibold text-sm tracking-widest uppercase mb-2">
                Featured Stories
              </m.p>
              <m.h2 variants={fadeUp} className="font-display text-4xl font-bold text-forest">
                Journals Worth Reading
              </m.h2>
            </div>
            <m.div variants={fadeUp}>
              <Link to="/explore" className="text-forest font-semibold text-sm flex items-center gap-1 hover:text-coral transition-colors">
                See All <ArrowRight className="w-4 h-4" />
              </Link>
            </m.div>
          </m.div>

          <m.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {journals.slice(0, 3).map((journal) => (
              <m.div key={journal.id} variants={fadeUp}>
                <JournalCard journal={journal} />
              </m.div>
            ))}
          </m.div>
        </div>
      </section>

      {/* ───── HOW IT WORKS ───── */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <m.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-14"
          >
            <m.p variants={fadeUp} className="text-coral font-semibold text-sm tracking-widest uppercase mb-3">
              Simple as 1-2-3
            </m.p>
            <m.h2 variants={fadeUp} className="font-display text-4xl font-bold text-forest">
              Start Your Journey Today
            </m.h2>
          </m.div>

          <m.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 relative"
          >
            {/* Connecting line */}
            <div className="hidden md:block absolute top-12 left-1/3 right-1/3 h-0.5 bg-gradient-to-r from-forest/20 via-coral/50 to-forest/20" />

            {[
              { step: "01", title: "Create a Profile", desc: "Choose a name and travel style for your profile on this device." },
              { step: "02", title: "Create Journal", desc: "Name your trip, add an entry and save your notes in this browser." },
              { step: "03", title: "Share & Discover", desc: "Explore travel journals and pass your favorite stories along to friends." },
            ].map((s, i) => (
              <m.div
                key={i}
                variants={fadeUp}
                className="text-center relative"
              >
                <div className="w-24 h-24 rounded-full bg-gradient-forest flex items-center justify-center mx-auto mb-5 shadow-forest">
                  <span className="font-display text-2xl font-bold text-sand">{s.step}</span>
                </div>
                <h3 className="font-display text-xl font-bold text-forest mb-3">{s.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
              </m.div>
            ))}
          </m.div>
        </div>
      </section>

      {/* ───── CTA BANNER ───── */}
      <section className="relative py-24 overflow-hidden">
        <img
          loading="lazy"
          decoding="async"
          src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1920&h=600&fit=crop&auto=format&q=75"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-forest-dark/80" />
        <div className="relative z-10 container mx-auto px-4 text-center">
          <m.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <m.h2 variants={fadeUp} className="font-display text-5xl font-bold text-white mb-4">
              Where will you go next?
            </m.h2>
            <m.p variants={fadeUp} className="text-white/70 text-lg max-w-xl mx-auto mb-8">
              Your next adventure deserves to be remembered. Start your free journal now.
            </m.p>
            <m.div variants={fadeUp}>
              <Link
                to="/register"
                className="inline-flex items-center gap-2 px-10 py-4 bg-coral hover:bg-coral-dark rounded-2xl text-white font-bold text-lg transition-all shadow-coral hover:scale-105"
              >
                Start for Free <ArrowRight className="w-5 h-5" />
              </Link>
            </m.div>
          </m.div>
        </div>
      </section>

      <section className="py-20 bg-sand-light">
        <div className="container mx-auto px-4 max-w-2xl">
          <h2 className="font-display text-4xl font-bold text-forest text-center mb-8">Get in Touch</h2>
          <ContactForm />
        </div>
      </section>

      <Footer />
    </div>
  );
}
