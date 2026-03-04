import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="bg-charcoal py-16">
    <div className="container mx-auto px-4 lg:px-8">
      <div className="grid md:grid-cols-3 gap-12">
        <div>
          <h3 className="font-display text-2xl font-bold text-primary-foreground mb-4">
            Graze <span className="text-gold">&</span> Grain
          </h3>
          <p className="text-warm-stone text-sm leading-relaxed">
            Farm-to-table dining in the heart of Coimbatore. Where every plate tells a story of local harvests and culinary passion.
          </p>
        </div>
        <div>
          <h4 className="font-display text-lg text-primary-foreground mb-4">Quick Links</h4>
          <div className="flex flex-col gap-2">
            <Link to="/" className="text-warm-stone text-sm hover:text-gold transition-colors">Home</Link>
            <Link to="/menu" className="text-warm-stone text-sm hover:text-gold transition-colors">Menu</Link>
            <Link to="/about" className="text-warm-stone text-sm hover:text-gold transition-colors">About</Link>
          </div>
        </div>
        <div>
          <h4 className="font-display text-lg text-primary-foreground mb-4">Visit Us</h4>
          <p className="text-warm-stone text-sm leading-relaxed">
            123 Farm Road, RS Puram<br />
            Coimbatore, Tamil Nadu 641002<br />
            <span className="text-gold">+91 98765 43210</span>
          </p>
          <p className="text-warm-stone text-sm mt-3">
            Tue–Sun: 11:30 AM – 10:30 PM<br />
            Monday: Closed
          </p>
        </div>
      </div>
      <div className="border-t border-warm-stone/20 mt-12 pt-8 text-center">
        <p className="text-warm-stone/60 text-xs">© 2026 Graze & Grain. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
