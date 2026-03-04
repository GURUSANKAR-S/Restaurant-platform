import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/about-hero.jpg')" }}
        />
        <div className="absolute inset-0 bg-[hsl(var(--hero-overlay)/0.6)]" />
        <div className="relative z-10 text-center px-4 animate-fade-in">
          <p className="font-body text-sm uppercase tracking-[0.3em] text-gold mb-4">Our Story</p>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-primary-foreground">
            About Graze & Grain
          </h1>
        </div>
      </section>

      {/* Story */}
      <section className="py-24">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="font-body text-sm uppercase tracking-[0.2em] text-gold mb-3">Est. 2024</p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
                From Soil to Soul
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Graze & Grain was born from a simple belief: that food should be honest, seasonal, and deeply connected to the land it comes from. Founded in the heart of Coimbatore, our restaurant is a celebration of Tamil Nadu's rich agricultural heritage.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We partner directly with over 20 local farms within a 100-kilometre radius, ensuring that every ingredient on your plate is as fresh as it is flavourful. Our menu changes with the seasons, because we believe the best cuisine follows nature's calendar.
              </p>
            </div>
            <div className="bg-secondary rounded-lg p-8">
              <h3 className="font-display text-xl font-semibold mb-4">What Sets Us Apart</h3>
              <ul className="space-y-4 text-sm text-muted-foreground">
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold mt-2 flex-shrink-0" />
                  <span><strong className="text-foreground">100% locally sourced</strong> — every ingredient traced back to the farm</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold mt-2 flex-shrink-0" />
                  <span><strong className="text-foreground">Seasonal menus</strong> — our offerings evolve with nature's harvest cycles</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold mt-2 flex-shrink-0" />
                  <span><strong className="text-foreground">Zero-waste kitchen</strong> — composting and sustainable practices at our core</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold mt-2 flex-shrink-0" />
                  <span><strong className="text-foreground">Open kitchen</strong> — watch our chefs craft each dish with care</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl text-center">
          <p className="font-body text-sm uppercase tracking-[0.2em] text-gold mb-3">The People</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-12">Meet Our Team</h2>
          <div className="grid sm:grid-cols-3 gap-8">
            {[
              { name: "Chef Arjun Menon", role: "Head Chef", desc: "15 years of culinary experience across India and Southeast Asia." },
              { name: "Priya Lakshmi", role: "Sous Chef", desc: "Specialist in farm-to-table cuisine and traditional Tamil flavours." },
              { name: "Karthik Rajan", role: "Founder & Owner", desc: "Passionate about sustainable dining and community-driven food systems." },
            ].map((person) => (
              <div key={person.name} className="bg-card rounded-lg p-6">
                <div className="w-20 h-20 rounded-full bg-muted mx-auto mb-4 flex items-center justify-center font-display text-2xl text-muted-foreground">
                  {person.name.charAt(0)}
                </div>
                <h3 className="font-display text-lg font-semibold">{person.name}</h3>
                <p className="text-gold text-sm mb-2">{person.role}</p>
                <p className="text-muted-foreground text-sm">{person.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-24">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <div className="text-center mb-12">
            <p className="font-body text-sm uppercase tracking-[0.2em] text-gold mb-3">Get in Touch</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">Visit Us</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: MapPin, title: "Address", text: "123 Farm Road, RS Puram\nCoimbatore, TN 641002" },
              { icon: Phone, title: "Phone", text: "+91 98765 43210" },
              { icon: Mail, title: "Email", text: "hello@grazeandgrain.in" },
              { icon: Clock, title: "Hours", text: "Tue–Sun: 11:30 AM – 10:30 PM\nMonday: Closed" },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="text-center p-6 rounded-lg bg-card border border-border">
                <Icon className="mx-auto mb-3 text-gold" size={24} />
                <h3 className="font-display text-sm font-semibold mb-2">{title}</h3>
                <p className="text-muted-foreground text-sm whitespace-pre-line">{text}</p>
              </div>
            ))}
          </div>

          {/* Map placeholder */}
          <div className="mt-12 rounded-lg overflow-hidden bg-muted h-64 flex items-center justify-center border border-border">
            <div className="text-center text-muted-foreground">
              <MapPin size={32} className="mx-auto mb-2" />
              <p className="font-display text-lg">RS Puram, Coimbatore</p>
              <p className="text-sm">Tamil Nadu 641002, India</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutPage;
