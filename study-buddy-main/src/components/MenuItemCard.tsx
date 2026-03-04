import { Badge } from "@/components/ui/badge";

interface MenuItemCardProps {
  name: string;
  description: string | null;
  price: number;
  image_url: string | null;
  is_available: boolean;
  is_featured: boolean;
}

const MenuItemCard = ({ name, description, price, image_url, is_available, is_featured }: MenuItemCardProps) => {
  return (
    <div className={`group rounded-lg overflow-hidden border border-border bg-card transition-all duration-300 hover:shadow-lg ${!is_available ? "opacity-60" : ""}`}>
      <div className="aspect-[4/3] overflow-hidden bg-muted relative">
        {image_url ? (
          <img
            src={image_url}
            alt={name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            onError={(e) => {
              e.currentTarget.src = "/placeholder.svg";
            }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted-foreground font-display text-lg">
            {name.charAt(0)}
          </div>
        )}
        {is_featured && (
          <Badge className="absolute top-3 left-3 bg-gold text-charcoal font-body text-xs">
            Featured
          </Badge>
        )}
        {!is_available && (
          <Badge variant="secondary" className="absolute top-3 right-3 font-body text-xs">
            Unavailable
          </Badge>
        )}
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-display text-lg font-semibold leading-tight">{name}</h3>
          <span className="font-body text-sm font-semibold text-primary whitespace-nowrap">
            ₹{price.toFixed(0)}
          </span>
        </div>
        {description && (
          <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2">{description}</p>
        )}
      </div>
    </div>
  );
};

export default MenuItemCard;
