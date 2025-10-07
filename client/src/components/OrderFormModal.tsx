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
import { useToast } from "@/hooks/use-toast";

interface Gift {
  id: string;
  name: string;
  price: string;
  priceKrw: number;
}

interface OrderFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedGiftId?: string;
  gifts: Gift[];
}

export default function OrderFormModal({ isOpen, onClose, selectedGiftId, gifts }: OrderFormModalProps) {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    senderName: "",
    senderCountry: "",
    senderEmail: "",
    receiverName: "",
    receiverPhone: "",
    receiverPostcode: "",
    receiverAddress1: "",
    receiverAddress2: "",
    preferredDate: "",
    message: "",
    giftCode: selectedGiftId || "",
  });

  const selectedGift = gifts.find(g => g.id === formData.giftCode);
  const messageLength = formData.message.length;

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          senderName: formData.senderName,
          senderCountry: formData.senderCountry,
          senderEmail: formData.senderEmail,
          receiverName: formData.receiverName,
          receiverPhone: formData.receiverPhone,
          receiverPostcode: formData.receiverPostcode,
          receiverAddress1: formData.receiverAddress1,
          receiverAddress2: formData.receiverAddress2 || null,
          preferredDate: formData.preferredDate,
          giftCode: formData.giftCode,
          giftPriceKrw: selectedGift?.priceKrw || 0,
          message: formData.message || null,
        }),
      });

      const data = await response.json();

      if (data.success) {
        toast({
          title: "Order successfully submitted!",
          description: "Thank you for your order. We will process it soon.",
        });
        
        setFormData({
          senderName: "",
          senderCountry: "",
          senderEmail: "",
          receiverName: "",
          receiverPhone: "",
          receiverPostcode: "",
          receiverAddress1: "",
          receiverAddress2: "",
          preferredDate: "",
          message: "",
          giftCode: "",
        });
        onClose();
      } else {
        toast({
          variant: "destructive",
          title: "Order submission failed",
          description: data.error || "Please check your information and try again.",
        });
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to submit order. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
      <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-card rounded-lg shadow-xl border border-card-border">
        <div className="sticky top-0 bg-card border-b border-card-border p-6 flex items-center justify-between z-10">
          <h2 className="font-serif text-3xl font-medium text-foreground">Gift Order Form</h2>
          <button
            onClick={onClose}
            className="p-2 hover-elevate active-elevate-2 rounded-md"
            data-testid="button-close-form"
            type="button"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Sender Information</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="senderName" className="text-sm font-medium uppercase tracking-wide">
                  Sender Name *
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
                  Sender Country *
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

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="senderEmail" className="text-sm font-medium uppercase tracking-wide">
                  Sender Email *
                </Label>
                <Input
                  id="senderEmail"
                  type="email"
                  value={formData.senderEmail}
                  onChange={(e) => handleChange("senderEmail", e.target.value)}
                  placeholder="your.email@example.com"
                  required
                  data-testid="input-sender-email"
                />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-medium">Receiver Information (Korea)</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="receiverName" className="text-sm font-medium uppercase tracking-wide">
                  Receiver Name *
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
                  Receiver Phone *
                </Label>
                <Input
                  id="receiverPhone"
                  value={formData.receiverPhone}
                  onChange={(e) => handleChange("receiverPhone", e.target.value)}
                  placeholder="+82 10-1234-5678"
                  required
                  pattern="^\+82\s?\d{2,3}-?\d{3,4}-?\d{4}$"
                  title="Please use +82 format (e.g., +82 10-1234-5678)"
                  data-testid="input-receiver-phone"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="receiverPostcode" className="text-sm font-medium uppercase tracking-wide">
                  Postcode *
                </Label>
                <Input
                  id="receiverPostcode"
                  value={formData.receiverPostcode}
                  onChange={(e) => handleChange("receiverPostcode", e.target.value)}
                  placeholder="12345"
                  required
                  data-testid="input-receiver-postcode"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="preferredDate" className="text-sm font-medium uppercase tracking-wide">
                  Preferred Delivery Date *
                </Label>
                <Input
                  id="preferredDate"
                  type="date"
                  value={formData.preferredDate}
                  onChange={(e) => handleChange("preferredDate", e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  required
                  data-testid="input-preferred-date"
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="receiverAddress1" className="text-sm font-medium uppercase tracking-wide">
                  Address Line 1 *
                </Label>
                <Input
                  id="receiverAddress1"
                  value={formData.receiverAddress1}
                  onChange={(e) => handleChange("receiverAddress1", e.target.value)}
                  placeholder="Street address, P.O. box"
                  required
                  data-testid="input-receiver-address1"
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="receiverAddress2" className="text-sm font-medium uppercase tracking-wide">
                  Address Line 2
                </Label>
                <Input
                  id="receiverAddress2"
                  value={formData.receiverAddress2}
                  onChange={(e) => handleChange("receiverAddress2", e.target.value)}
                  placeholder="Apartment, suite, unit, building, floor, etc."
                  data-testid="input-receiver-address2"
                />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-medium">Gift Selection & Message</h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="giftSelection" className="text-sm font-medium uppercase tracking-wide">
                  Gift Selection *
                </Label>
                <Select
                  value={formData.giftCode}
                  onValueChange={(value) => handleChange("giftCode", value)}
                  required
                >
                  <SelectTrigger id="giftSelection" data-testid="select-gift">
                    <SelectValue placeholder="Choose a gift set" />
                  </SelectTrigger>
                  <SelectContent>
                    {gifts.map((gift) => (
                      <SelectItem key={gift.id} value={gift.id}>
                        {gift.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium uppercase tracking-wide">
                  Price (Auto-filled)
                </Label>
                <div className="flex items-center h-9 px-3 py-2 border border-input rounded-md bg-muted">
                  <p className="text-sm font-medium" data-testid="text-auto-price">
                    {selectedGift ? selectedGift.price : "Select a gift"}
                  </p>
                </div>
              </div>

              <div className="space-y-2 md:col-span-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="message" className="text-sm font-medium uppercase tracking-wide">
                    Message Card Content
                  </Label>
                  <span className="text-xs text-muted-foreground" data-testid="text-char-count">
                    {messageLength}/300
                  </span>
                </div>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => {
                    if (e.target.value.length <= 300) {
                      handleChange("message", e.target.value);
                    }
                  }}
                  placeholder="Write your heartfelt message..."
                  rows={4}
                  maxLength={300}
                  data-testid="input-message-card"
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="paymentMethod" className="text-sm font-medium uppercase tracking-wide">
              Payment Method *
            </Label>
            <Select required>
              <SelectTrigger id="paymentMethod" data-testid="select-payment">
                <SelectValue placeholder="Select payment method" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="paypal">PayPal</SelectItem>
                <SelectItem value="credit-card">Credit Card</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-xs text-muted-foreground">
              Note: Payment processing will be handled separately
            </p>
          </div>

          <div className="flex gap-4 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1"
              disabled={isSubmitting}
              data-testid="button-cancel"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1"
              disabled={isSubmitting}
              data-testid="button-submit-order"
            >
              {isSubmitting ? "Submitting..." : "Submit Order"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
