import { useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface OrderFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedGiftId?: string;
  gifts: Array<{ id: string; name: string; price: string }>;
}

export default function OrderFormModal({ isOpen, onClose, selectedGiftId, gifts }: OrderFormModalProps) {
  const [formData, setFormData] = useState({
    senderName: "",
    senderCountry: "",
    receiverName: "",
    receiverAddress: "",
    receiverPhone: "",
    messageCard: "",
    giftSelection: selectedGiftId || "",
    paymentMethod: "",
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Order submitted:", formData);
    alert("Thank you! Your gift order has been received.");
    onClose();
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
      <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-card rounded-lg shadow-xl border border-card-border">
        <div className="sticky top-0 bg-card border-b border-card-border p-6 flex items-center justify-between">
          <h2 className="font-serif text-3xl font-medium text-foreground">Gift Order Form</h2>
          <button
            onClick={onClose}
            className="p-2 hover-elevate active-elevate-2 rounded-md"
            data-testid="button-close-form"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="senderName" className="text-sm font-medium uppercase tracking-wide">
                Sender Name
              </Label>
              <Input
                id="senderName"
                value={formData.senderName}
                onChange={(e) => handleChange("senderName", e.target.value)}
                placeholder="Your name"
                required
                data-testid="input-sender-name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="senderCountry" className="text-sm font-medium uppercase tracking-wide">
                Sender Country
              </Label>
              <Input
                id="senderCountry"
                value={formData.senderCountry}
                onChange={(e) => handleChange("senderCountry", e.target.value)}
                placeholder="Your country"
                required
                data-testid="input-sender-country"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="receiverName" className="text-sm font-medium uppercase tracking-wide">
                Receiver Name
              </Label>
              <Input
                id="receiverName"
                value={formData.receiverName}
                onChange={(e) => handleChange("receiverName", e.target.value)}
                placeholder="Recipient's name"
                required
                data-testid="input-receiver-name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="receiverPhone" className="text-sm font-medium uppercase tracking-wide">
                Receiver Phone (Korea)
              </Label>
              <Input
                id="receiverPhone"
                value={formData.receiverPhone}
                onChange={(e) => handleChange("receiverPhone", e.target.value)}
                placeholder="+82 10-1234-5678"
                required
                data-testid="input-receiver-phone"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="receiverAddress" className="text-sm font-medium uppercase tracking-wide">
              Receiver Address (Korea)
            </Label>
            <Textarea
              id="receiverAddress"
              value={formData.receiverAddress}
              onChange={(e) => handleChange("receiverAddress", e.target.value)}
              placeholder="Full delivery address in Korea"
              required
              rows={3}
              data-testid="input-receiver-address"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="messageCard" className="text-sm font-medium uppercase tracking-wide">
              Message Card Content
            </Label>
            <Textarea
              id="messageCard"
              value={formData.messageCard}
              onChange={(e) => handleChange("messageCard", e.target.value)}
              placeholder="Write your heartfelt message..."
              rows={4}
              data-testid="input-message-card"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="giftSelection" className="text-sm font-medium uppercase tracking-wide">
                Gift Selection
              </Label>
              <Select
                value={formData.giftSelection}
                onValueChange={(value) => handleChange("giftSelection", value)}
                required
              >
                <SelectTrigger id="giftSelection" data-testid="select-gift">
                  <SelectValue placeholder="Choose a gift set" />
                </SelectTrigger>
                <SelectContent>
                  {gifts.map((gift) => (
                    <SelectItem key={gift.id} value={gift.id}>
                      {gift.name} - {gift.price}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="paymentMethod" className="text-sm font-medium uppercase tracking-wide">
                Payment Method
              </Label>
              <Select
                value={formData.paymentMethod}
                onValueChange={(value) => handleChange("paymentMethod", value)}
                required
              >
                <SelectTrigger id="paymentMethod" data-testid="select-payment">
                  <SelectValue placeholder="Select payment method" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="credit-card">Credit Card</SelectItem>
                  <SelectItem value="paypal">PayPal</SelectItem>
                  <SelectItem value="bank-transfer">Bank Transfer</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1"
              data-testid="button-cancel"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1"
              data-testid="button-submit-order"
            >
              Submit Order
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
