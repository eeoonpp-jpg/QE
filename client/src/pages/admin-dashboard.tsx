import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { LogOut, Package, Download, RefreshCw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { queryClient } from "@/lib/queryClient";

interface Order {
  id: string;
  createdAt: Date;
  senderName: string;
  senderCountry: string;
  senderEmail: string;
  receiverName: string;
  receiverPhone: string;
  receiverPostcode: string;
  receiverAddress1: string;
  receiverAddress2: string | null;
  preferredDate: string;
  giftCode: string;
  giftPriceKrw: number;
  message: string | null;
  status: string;
}

const giftNames: Record<string, string> = {
  "1": "QE ORIGINAL SET",
  "2": "LUXURY EDITION",
  "3": "WINE & ROSE PACKAGE",
  "4": "100 ROSES BOUQUET",
};

export default function AdminDashboard() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [filterCountry, setFilterCountry] = useState("");
  const [filterGift, setFilterGift] = useState("");
  const [filterDateFrom, setFilterDateFrom] = useState("");
  const [filterDateTo, setFilterDateTo] = useState("");

  const { data: ordersData, isLoading, refetch } = useQuery<{ success: boolean; orders: Order[] }>({
    queryKey: ['/api/orders'],
  });

  useEffect(() => {
    const isLoggedIn = sessionStorage.getItem("isAdminLoggedIn");
    if (!isLoggedIn) {
      setLocation("/admin");
    }
  }, [setLocation]);

  useEffect(() => {
    const interval = setInterval(() => {
      refetch();
    }, 30000);

    return () => clearInterval(interval);
  }, [refetch]);

  const handleLogout = () => {
    sessionStorage.removeItem("isAdminLoggedIn");
    setLocation("/admin");
  };

  const handleStatusUpdate = async (orderId: string, newStatus: string) => {
    try {
      const response = await fetch(`/api/orders/${orderId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });

      const data = await response.json();

      if (data.success) {
        toast({
          title: "Status updated",
          description: `Order status changed to ${newStatus}`,
        });
        queryClient.invalidateQueries({ queryKey: ['/api/orders'] });
      } else {
        toast({
          variant: "destructive",
          title: "Update failed",
          description: data.error || "Failed to update status",
        });
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to update order status",
      });
    }
  };

  const handleExportCSV = () => {
    if (!ordersData?.orders) return;

    const filtered = getFilteredOrders();
    const headers = [
      "Order ID", "Created At", "Sender Name", "Sender Country", "Sender Email",
      "Receiver Name", "Receiver Phone", "Postcode", "Address 1", "Address 2",
      "Preferred Date", "Gift", "Price (KRW)", "Message", "Status"
    ];

    const rows = filtered.map(order => [
      order.id,
      new Date(order.createdAt).toLocaleString(),
      order.senderName,
      order.senderCountry,
      order.senderEmail,
      order.receiverName,
      order.receiverPhone,
      order.receiverPostcode,
      order.receiverAddress1,
      order.receiverAddress2 || "",
      order.preferredDate,
      giftNames[order.giftCode] || order.giftCode,
      order.giftPriceKrw.toLocaleString(),
      order.message || "",
      order.status,
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(","))
    ].join("\n");

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `qe-orders-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);

    toast({
      title: "CSV exported",
      description: `Exported ${filtered.length} orders`,
    });
  };

  const getFilteredOrders = () => {
    if (!ordersData?.orders) return [];

    return ordersData.orders.filter(order => {
      if (filterCountry && !order.senderCountry.toLowerCase().includes(filterCountry.toLowerCase())) {
        return false;
      }
      if (filterGift && order.giftCode !== filterGift) {
        return false;
      }
      if (filterDateFrom && new Date(order.createdAt) < new Date(filterDateFrom)) {
        return false;
      }
      if (filterDateTo) {
        const toDate = new Date(filterDateTo);
        toDate.setHours(23, 59, 59, 999);
        if (new Date(order.createdAt) > toDate) {
          return false;
        }
      }
      return true;
    });
  };

  const filteredOrders = getFilteredOrders();
  const uniqueCountries = ordersData?.orders 
    ? Array.from(new Set(ordersData.orders.map(o => o.senderCountry))).sort()
    : [];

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
        <div className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Package className="w-6 h-6 text-primary" />
            <div>
              <h2 className="text-2xl font-medium">Gift Orders</h2>
              <p className="text-sm text-muted-foreground">
                {isLoading ? "Loading..." : (
                  <>
                    Showing <span className="font-medium" data-testid="text-filtered-count">{filteredOrders.length}</span> of{" "}
                    <span className="font-medium" data-testid="text-total-count">{ordersData?.orders.length || 0}</span> orders
                  </>
                )}
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => refetch()}
              data-testid="button-refresh"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </Button>
            <Button
              variant="outline"
              onClick={handleExportCSV}
              disabled={!ordersData?.orders || filteredOrders.length === 0}
              data-testid="button-export-csv"
            >
              <Download className="w-4 h-4 mr-2" />
              Export CSV
            </Button>
          </div>
        </div>

        <Card className="mb-8">
          <CardHeader>
            <h3 className="text-lg font-medium">Filters</h3>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label htmlFor="filterCountry" className="text-sm">Country</Label>
                <Select value={filterCountry} onValueChange={setFilterCountry}>
                  <SelectTrigger id="filterCountry" data-testid="select-filter-country">
                    <SelectValue placeholder="All countries" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">All countries</SelectItem>
                    {uniqueCountries.map(country => (
                      <SelectItem key={country} value={country}>{country}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="filterGift" className="text-sm">Gift</Label>
                <Select value={filterGift} onValueChange={setFilterGift}>
                  <SelectTrigger id="filterGift" data-testid="select-filter-gift">
                    <SelectValue placeholder="All gifts" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">All gifts</SelectItem>
                    {Object.entries(giftNames).map(([id, name]) => (
                      <SelectItem key={id} value={id}>{name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="filterDateFrom" className="text-sm">From Date</Label>
                <Input
                  id="filterDateFrom"
                  type="date"
                  value={filterDateFrom}
                  onChange={(e) => setFilterDateFrom(e.target.value)}
                  data-testid="input-filter-date-from"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="filterDateTo" className="text-sm">To Date</Label>
                <Input
                  id="filterDateTo"
                  type="date"
                  value={filterDateTo}
                  onChange={(e) => setFilterDateTo(e.target.value)}
                  data-testid="input-filter-date-to"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {isLoading ? (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">Loading orders...</p>
            </CardContent>
          </Card>
        ) : filteredOrders.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">
                {ordersData?.orders.length === 0 ? "No orders yet" : "No orders match the filters"}
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            {filteredOrders.map((order) => (
              <Card key={order.id} data-testid={`card-order-${order.id}`}>
                <CardHeader className="border-b border-card-border">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="font-medium text-lg" data-testid={`text-gift-${order.id}`}>
                        {giftNames[order.giftCode] || order.giftCode}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        <span data-testid={`text-date-${order.id}`}>
                          {new Date(order.createdAt).toLocaleString()}
                        </span>
                        {" · "}
                        <span data-testid={`text-price-${order.id}`}>
                          ₩{order.giftPriceKrw.toLocaleString()} KRW
                        </span>
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-xs uppercase tracking-wide text-muted-foreground mb-1">
                          Order ID
                        </p>
                        <p className="text-sm font-mono" data-testid={`text-order-id-${order.id}`}>
                          {order.id.slice(0, 8)}
                        </p>
                      </div>
                      <div className="min-w-[140px]">
                        <Label className="text-xs uppercase tracking-wide text-muted-foreground mb-1">
                          Status
                        </Label>
                        <Select
                          value={order.status}
                          onValueChange={(value) => handleStatusUpdate(order.id, value)}
                        >
                          <SelectTrigger data-testid={`select-status-${order.id}`}>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Pending">Pending</SelectItem>
                            <SelectItem value="Confirmed">Confirmed</SelectItem>
                            <SelectItem value="Delivered">Delivered</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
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
                          <p className="text-sm">
                            <span className="font-medium">Email:</span>{" "}
                            <span data-testid={`text-sender-email-${order.id}`}>{order.senderEmail}</span>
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
                            <span className="font-medium">Postcode:</span>{" "}
                            <span data-testid={`text-receiver-postcode-${order.id}`}>{order.receiverPostcode}</span>
                          </p>
                          <p className="text-sm">
                            <span className="font-medium">Address:</span>{" "}
                            <span data-testid={`text-receiver-address-${order.id}`}>
                              {order.receiverAddress1}
                              {order.receiverAddress2 && `, ${order.receiverAddress2}`}
                            </span>
                          </p>
                          <p className="text-sm">
                            <span className="font-medium">Preferred Date:</span>{" "}
                            <span data-testid={`text-preferred-date-${order.id}`}>{order.preferredDate}</span>
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {order.message && (
                        <div>
                          <p className="text-xs uppercase tracking-wide text-muted-foreground font-medium mb-2">
                            Message Card
                          </p>
                          <div className="bg-accent/20 rounded-md p-4">
                            <p className="text-sm italic" data-testid={`text-message-${order.id}`}>
                              "{order.message}"
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
