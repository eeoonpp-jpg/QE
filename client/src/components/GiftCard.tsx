import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface GiftCardProps {
  id: string;
  name: string;
  description: string;
  items: string[];
  price: string;
  priceKrw: number;
  image: string;
  onSelectGift: (giftId: string) => void;
}

export default function GiftCard({ id, name, description, items, price, image, onSelectGift }: GiftCardProps) {
  return (
    <Card className="group overflow-hidden transition-all duration-300 hover:shadow-xl" data-testid={`card-gift-${id}`}>
      <CardHeader className="p-0">
        <div className="aspect-[3/4] overflow-hidden">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            data-testid={`img-gift-${id}`}
          />
        </div>
      </CardHeader>
      <CardContent className="p-6 space-y-4">
        <div>
          <h3 className="font-serif text-2xl font-medium text-foreground mb-2" data-testid={`text-gift-name-${id}`}>
            {name}
          </h3>
          <p className="text-sm text-muted-foreground" data-testid={`text-gift-description-${id}`}>
            {description}
          </p>
        </div>
        
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-wider text-muted-foreground font-medium">Includes:</p>
          <ul className="space-y-1">
            {items.map((item, index) => (
              <li key={index} className="text-sm text-foreground flex items-start">
                <span className="text-primary mr-2">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        
        <div className="pt-4 border-t border-border">
          <p className="text-3xl font-serif font-medium text-foreground" data-testid={`text-gift-price-${id}`}>
            {price}
          </p>
        </div>
      </CardContent>
      <CardFooter className="p-6 pt-0">
        <Button
          onClick={() => onSelectGift(id)}
          className="w-full"
          variant="default"
          data-testid={`button-send-gift-${id}`}
        >
          Send Gift
        </Button>
      </CardFooter>
    </Card>
  );
}
