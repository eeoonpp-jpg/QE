import { Globe, Heart, Package } from "lucide-react";

export default function AboutSection() {
  return (
    <section className="py-20 md:py-32 bg-accent/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center justify-center p-3 rounded-full bg-primary/10 mb-4">
            <Globe className="w-6 h-6 text-primary" />
          </div>
          
          <h2 className="font-serif text-4xl md:text-5xl font-normal text-foreground leading-tight">
            About QE
          </h2>
          
          <blockquote className="text-xl md:text-2xl font-serif font-light text-foreground/90 leading-relaxed italic">
            "QE connects hearts beyond borders. Even from afar, we help you share love and warmth under the same sky."
          </blockquote>
          
          <div className="grid md:grid-cols-3 gap-8 pt-12">
            <div className="space-y-3">
              <div className="inline-flex items-center justify-center p-3 rounded-full bg-card">
                <Heart className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-medium text-lg">Heartfelt Service</h3>
              <p className="text-sm text-muted-foreground">
                Every gift is carefully curated and delivered with love
              </p>
            </div>
            
            <div className="space-y-3">
              <div className="inline-flex items-center justify-center p-3 rounded-full bg-card">
                <Package className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-medium text-lg">Premium Quality</h3>
              <p className="text-sm text-muted-foreground">
                Only the finest products for your special someone
              </p>
            </div>
            
            <div className="space-y-3">
              <div className="inline-flex items-center justify-center p-3 rounded-full bg-card">
                <Globe className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-medium text-lg">Worldwide Reach</h3>
              <p className="text-sm text-muted-foreground">
                Send gifts from anywhere to Korea with ease
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
