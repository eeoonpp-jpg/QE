import { useState } from "react";
import Hero from "@/components/Hero";
import GiftCard from "@/components/GiftCard";
import AboutSection from "@/components/AboutSection";
import OrderFormModal from "@/components/OrderFormModal";
import { Link } from "wouter";

import giftImage1 from "@assets/stock_images/luxury_flower_bouque_70179618.jpg";
import giftImage2 from "@assets/stock_images/luxury_charcoal_bath_72ba694e.jpg";
import giftImage3 from "@assets/stock_images/romantic_wine_bottle_26897124.jpg";
import giftImage4 from "@assets/stock_images/luxury_100_red_roses_dc8a1e3a.jpg";

const gifts = [
  {
    id: "1",
    name: "QE ORIGINAL SET",
    description: "Premium",
    items: ["Large Flower Bouquet", "Premium Chocolates", "Luxury Diffuser"],
    price: "$120",
    image: giftImage1,
  },
  {
    id: "2",
    name: "LUXURY EDITION",
    description: "For your hardworking self",
    items: ["Charcoal Bathrobe", "Scented Candle", "Premium Tea", "Body Scrub"],
    price: "$150",
    image: giftImage2,
  },
  {
    id: "3",
    name: "WINE & ROSE PACKAGE",
    description: "Romantic Set",
    items: ["Premium Wine", "Gourmet Chocolates", "Luxury Rose Bouquet", "Handwritten Letter"],
    price: "$180",
    image: giftImage3,
  },
  {
    id: "4",
    name: "100 ROSES BOUQUET",
    description: "Ultimate Romance",
    items: ["100 Premium Roses", "Elegant Wrapping", "Care Instructions", "Free Delivery"],
    price: "$250",
    image: giftImage4,
  },
];

export default function Home() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedGiftId, setSelectedGiftId] = useState<string | undefined>();

  const handleSelectGift = (giftId: string) => {
    setSelectedGiftId(giftId);
    setIsFormOpen(true);
  };

  return (
    <div className="min-h-screen">
      <header className="fixed top-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="font-serif text-2xl md:text-3xl font-medium text-foreground">
            QE
          </h1>
          <Link href="/admin">
            <a className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-admin">
              Admin
            </a>
          </Link>
        </div>
      </header>

      <main className="pt-16">
        <Hero />

        <section id="gifts-section" className="py-20 md:py-32">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="font-serif text-4xl md:text-5xl font-normal text-foreground mb-4">
                Our Gift Collections
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Carefully curated gift sets to express your love and appreciation
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {gifts.map((gift) => (
                <GiftCard
                  key={gift.id}
                  {...gift}
                  onSelectGift={handleSelectGift}
                />
              ))}
            </div>
          </div>
        </section>

        <AboutSection />

        <section className="py-20 bg-primary/5">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-serif text-3xl md:text-4xl font-normal text-foreground mb-6">
              Ready to Send Love?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Choose a gift above or contact us for custom arrangements
            </p>
          </div>
        </section>
      </main>

      <footer className="py-12 bg-accent/20 border-t border-border">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-muted-foreground">
            © 2024 QE. Connecting hearts beyond borders.
          </p>
        </div>
      </footer>

      <OrderFormModal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        selectedGiftId={selectedGiftId}
        gifts={gifts}
      />
    </div>
  );
}
