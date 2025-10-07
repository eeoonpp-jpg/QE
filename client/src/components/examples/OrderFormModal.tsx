import { useState } from 'react';
import OrderFormModal from '../OrderFormModal';
import { Button } from '@/components/ui/button';

export default function OrderFormModalExample() {
  const [isOpen, setIsOpen] = useState(false);

  const gifts = [
    { id: "1", name: "QE ORIGINAL SET", price: "$120" },
    { id: "2", name: "LUXURY EDITION", price: "$150" },
  ];

  return (
    <div className="p-8">
      <Button onClick={() => setIsOpen(true)}>Open Order Form</Button>
      <OrderFormModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        selectedGiftId="1"
        gifts={gifts}
      />
    </div>
  );
}
