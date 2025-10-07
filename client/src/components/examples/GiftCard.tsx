import GiftCard from '../GiftCard';

export default function GiftCardExample() {
  return (
    <div className="max-w-sm">
      <GiftCard
        id="1"
        name="QE ORIGINAL SET"
        description="Premium"
        items={["Large Flower Bouquet", "Premium Chocolates", "Luxury Diffuser"]}
        price="$120"
        image="https://images.unsplash.com/photo-1561052967-61fc91e48d79?w=400"
        onSelectGift={(id) => console.log('Gift selected:', id)}
      />
    </div>
  );
}
