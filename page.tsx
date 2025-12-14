"use client"

import type React from "react"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { CartProvider } from "@/lib/cart-context"
import { Package } from "lucide-react"
import { useState } from "react"

export default function TrackOrderPage() {
  const [orderId, setOrderId] = useState("")
  const [tracking, setTracking] = useState<any>(null)

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate order tracking
    setTracking({
      orderId: orderId,
      status: "In Transit",
      estimatedDelivery: "Tomorrow, Dec 12",
      updates: [
        { date: "Dec 11, 2:00 PM", status: "Out for delivery" },
        { date: "Dec 11, 9:00 AM", status: "Package dispatched from warehouse" },
        { date: "Dec 10, 3:00 PM", status: "Order confirmed and processing" },
      ],
    })
  }

  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 container mx-auto px-4 py-12">
          <div className="max-w-2xl mx-auto">
            <h1 className="font-serif text-4xl font-semibold mb-4 text-center">Track Your Order</h1>
            <p className="text-muted-foreground text-center mb-12">
              Enter your order ID to check the status of your delivery
            </p>

            <Card className="p-6 mb-8">
              <form onSubmit={handleTrack} className="space-y-4">
                <div className="grid gap-2">
                  <Label htmlFor="orderId">Order ID</Label>
                  <Input
                    id="orderId"
                    placeholder="e.g., TH12345678"
                    value={orderId}
                    onChange={(e) => setOrderId(e.target.value)}
                    required
                  />
                </div>
                <Button type="submit" className="w-full">
                  Track Order
                </Button>
              </form>
            </Card>

            {tracking && (
              <Card className="p-6">
                <div className="flex items-center gap-3 mb-6 pb-6 border-b border-border">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Package className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Order ID: {tracking.orderId}</p>
                    <p className="font-semibold text-lg">{tracking.status}</p>
                    <p className="text-sm text-muted-foreground">Estimated delivery: {tracking.estimatedDelivery}</p>
                  </div>
                </div>

                <h3 className="font-medium mb-4">Tracking History</h3>
                <div className="space-y-4">
                  {tracking.updates.map((update: any, index: number) => (
                    <div key={index} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className={`w-3 h-3 rounded-full ${index === 0 ? "bg-primary" : "bg-muted"}`} />
                        {index < tracking.updates.length - 1 && <div className="w-0.5 h-full bg-muted mt-1" />}
                      </div>
                      <div className="pb-6">
                        <p className="font-medium">{update.status}</p>
                        <p className="text-sm text-muted-foreground">{update.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            )}
          </div>
        </main>
        <Footer />
      </div>
    </CartProvider>
  )
}
