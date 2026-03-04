import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { fetchFeaturedItems } from "@/lib/api";
import MenuItemCard from "@/components/MenuItemCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowRight } from "lucide-react";

const Index = () => {
  const { data: featured, isLoading } = useQuery({
    queryKey: ["featured-items"],
    queryFn: fetchFeaturedItems,
  });

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}
        />
        <div className="absolute inset-0 bg-[hsl(var(--hero-overlay)/0.65)]" />
        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto animate-fade-in">
          <p className="font-body text-sm uppercase tracking-[0.3em] text-gold mb-4">
            Farm to Table · Coimbatore
          </p>
          <h1 className="font-display text-5xl md:text-7xl font-bold text-primary-foreground mb-6 leading-tight">
            Graze & Grain
          </h1>
          <p className="font-body text-lg text-warm-stone mb-10 max-w-xl mx-auto leading-relaxed">
            Where locally sourced ingredients meet culinary artistry. Every dish tells the story of our land.
          </p>
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 bg-gold text-charcoal font-body font-semibold text-sm uppercase tracking-widest px-8 py-4 rounded-sm hover:bg-gold/90 transition-colors"
          >
            View Our Menu <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Featured Dishes */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <p className="font-body text-sm uppercase tracking-[0.2em] text-gold mb-3">From Our Kitchen</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">Featured Dishes</h2>
          </div>

          {isLoading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="space-y-4">
                  <Skeleton className="aspect-[4/3] w-full rounded-lg" />
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                </div>
              ))}
            </div>
          ) : featured && featured.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {featured.map((item) => (
                <MenuItemCard key={item.id} {...item} />
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground">No featured dishes available at the moment.</p>
          )}
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <div className="text-center">
            <p className="font-body text-sm uppercase tracking-[0.2em] text-gold mb-3">Our Philosophy</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-8">
              Rooted in the Land
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              At Graze & Grain, we believe that great food begins long before it reaches the kitchen. It starts in the soil, nurtured by the hands of local farmers who share our passion for quality and sustainability.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Every ingredient on our menu is carefully sourced from farms within 100 kilometres of Coimbatore. Our chefs transform these fresh harvests into dishes that honour tradition while embracing modern culinary techniques.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4 lg:px-8 flex flex-col md:flex-row items-center justify-center gap-6">
          <Link
            to="/menu"
            className="font-body font-semibold text-sm uppercase tracking-widest px-8 py-4 rounded-sm border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary transition-all"
          >
            Explore the Menu
          </Link>
          <span className="text-primary-foreground/40 font-display text-lg italic hidden md:block">or</span>
          <Link
            to="/about"
            className="font-body font-semibold text-sm uppercase tracking-widest px-8 py-4 rounded-sm bg-gold text-charcoal hover:bg-gold/90 transition-colors"
          >
            Book a Table
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
