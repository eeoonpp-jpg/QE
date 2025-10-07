import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LogOut, Package } from "lucide-react";

//todo: remove mock functionality - replace with real API data
const mockOrders = [
  {
    id: "1",
    senderName: "John Smith",
    senderCountry: "United States",
    receiverName: "김민수",
    receiverAddress: "서울시 강남구 테헤란로 123",
    receiverPhone: "+82 10-1234-5678",
    messageCard: "Happy Birthday! Miss you so much!",
    giftSelection: "QE ORIGINAL SET - $120",
    paymentMethod: "Credit Card",
    createdAt: "2024-10-07 14:30",
  },
  {
    id: "2",
    senderName: "Sarah Johnson",
    senderCountry: "Canada",
    receiverName: "이지은",
    receiverAddress: "부산시 해운대구 센텀중앙로 48",
    receiverPhone: "+82 10-9876-5432",
    messageCard: "Thinking of you always. Love you!",
    giftSelection: "100 ROSES BOUQUET - $250",
    paymentMethod: "PayPal",
    createdAt: "2024-10-07 10:15",
  },
];

export default function AdminDashboard() {
  const [, setLocation] = useLocation();
  const [orders] = useState(mockOrders);

  useEffect(() => {
    const isLoggedIn = sessionStorage.getItem("isAdminLoggedIn");
    if (!isLoggedIn) {
      setLocation("/admin");
    }
  }, [setLocation]);

  const handleLogout = () => {
    sessionStorage.removeItem("isAdminLoggedIn");
    setLocation("/admin");
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-card border-b border-card-border">
        <div className="container mx-auto px-4 py-6 flex items-center justify-between">
          <div>
            <h1 className="font-serif text-3xl font-medium text-foreground">QE Admin Dashboard</h1>
            <p className="text-sm text-muted-foreground mt-1">Manage gift orders</p>
          </div>
          <Button
            variant="outline"
            onClick={handleLogout}
            data-testid="button-logout"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Package className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-medium">Gift Orders</h2>
          </div>
          <p className="text-muted-foreground">
            Total orders: <span className="font-medium" data-testid="text-order-count">{orders.length}</span>
          </p>
        </div>

        <div className="space-y-6">
          {orders.map((order) => (
            <Card key={order.id} data-testid={`card-order-${order.id}`}>
              <CardHeader className="border-b border-card-border">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-medium text-lg" data-testid={`text-gift-${order.id}`}>
                      {order.giftSelection}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1" data-testid={`text-date-${order.id}`}>
                      Order Date: {order.createdAt}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
                      Order #{order.id}
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <div>
                      <p className="text-xs uppercase tracking-wide text-muted-foreground font-medium mb-2">
                        Sender Information
                      </p>
                      <div className="space-y-1">
                        <p className="text-sm">
                          <span className="font-medium">Name:</span>{" "}
                          <span data-testid={`text-sender-name-${order.id}`}>{order.senderName}</span>
                        </p>
                        <p className="text-sm">
                          <span className="font-medium">Country:</span>{" "}
                          <span data-testid={`text-sender-country-${order.id}`}>{order.senderCountry}</span>
                        </p>
                      </div>
                    </div>

                    <div>
                      <p className="text-xs uppercase tracking-wide text-muted-foreground font-medium mb-2">
                        Receiver Information
                      </p>
                      <div className="space-y-1">
                        <p className="text-sm">
                          <span className="font-medium">Name:</span>{" "}
                          <span data-testid={`text-receiver-name-${order.id}`}>{order.receiverName}</span>
                        </p>
                        <p className="text-sm">
                          <span className="font-medium">Phone:</span>{" "}
                          <span data-testid={`text-receiver-phone-${order.id}`}>{order.receiverPhone}</span>
                        </p>
                        <p className="text-sm">
                          <span className="font-medium">Address:</span>{" "}
                          <span data-testid={`text-receiver-address-${order.id}`}>{order.receiverAddress}</span>
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <p className="text-xs uppercase tracking-wide text-muted-foreground font-medium mb-2">
                        Message Card
                      </p>
                      <div className="bg-accent/20 rounded-md p-4">
                        <p className="text-sm italic" data-testid={`text-message-${order.id}`}>
                          "{order.messageCard}"
                        </p>
                      </div>
                    </div>

                    <div>
                      <p className="text-xs uppercase tracking-wide text-muted-foreground font-medium mb-2">
                        Payment Method
                      </p>
                      <p className="text-sm" data-testid={`text-payment-${order.id}`}>
                        {order.paymentMethod}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {orders.length === 0 && (
          <Card>
            <CardContent className="py-12 text-center">
              <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No orders yet</p>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}
