import { Heart } from "lucide-react";

export default function Hero() {
  const scrollToGifts = () => {
    const giftsSection = document.getElementById('gifts-section');
    giftsSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[70vh] flex items-center justify-center bg-gradient-to-br from-background via-secondary/30 to-accent/20">
      <div className="container mx-auto px-4 py-20 md:py-32 text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="inline-flex items-center justify-center p-3 rounded-full bg-primary/10 mb-4">
            <Heart className="w-8 h-8 text-primary" />
          </div>
          
          <h1 className="font-serif text-5xl md:text-7xl font-light tracking-tight text-foreground leading-tight">
            Even from afar,<br />
            <span className="text-primary">your heart can reach them.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Send meaningful gifts to your loved ones in Korea, no matter where you are in the world.
          </p>
          
          <button
            onClick={scrollToGifts}
            data-testid="button-view-gifts"
            className="inline-flex items-center px-8 py-4 text-base font-medium rounded-md bg-primary text-primary-foreground border border-primary-border hover-elevate active-elevate-2 transition-all"
          >
            Explore Our Gifts
          </button>
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-muted-foreground/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-muted-foreground/30 rounded-full"></div>
        </div>
      </div>
    </section>
  );
}
