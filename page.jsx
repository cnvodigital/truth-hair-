"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CartProvider } from "@/lib/cart-context"

export default function DeliveryTermsPage() {
  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 container mx-auto px-4 py-12">
          <div className="max-w-3xl mx-auto">
            <h1 className="font-serif text-4xl font-semibold mb-8">Terms & Conditions</h1>

            <div className="prose prose-sm max-w-none space-y-6 text-muted-foreground leading-relaxed">
              <section>
                <h2 className="font-serif text-2xl font-semibold text-foreground mb-3">Delivery Areas</h2>
                <p>
                  We deliver to all major cities and towns across Zimbabwe including Harare, Bulawayo, Mutare, Gweru,
                  and surrounding areas.
                </p>
              </section>

              <section>
                <h2 className="font-serif text-2xl font-semibold text-foreground mb-3">Delivery Times</h2>
                <p>
                  All orders are processed and delivered within <strong>2 to 7 business days</strong> from the date of
                  purchase, depending on your location within Zimbabwe.
                </p>
                <ul className="list-disc pl-6 space-y-2 mt-3">
                  <li>Harare: 2-3 business days</li>
                  <li>Other major cities: 3-5 business days</li>
                  <li>Remote areas: 5-7 business days</li>
                </ul>
              </section>

              <section>
                <h2 className="font-serif text-2xl font-semibold text-foreground mb-3">Delivery Fees</h2>
                <p>Standard delivery fee is $5 for orders within Zimbabwe. Free delivery on orders over $200.</p>
              </section>

              <section>
                <h2 className="font-serif text-2xl font-semibold text-foreground mb-3">Order Tracking</h2>
                <p>
                  Once your order is dispatched, you'll receive a confirmation via SMS and WhatsApp with your tracking
                  number. You can track your order anytime using our order tracking page.
                </p>
              </section>

              <section>
                <h2 className="font-serif text-2xl font-semibold text-foreground mb-3">Returns & Refunds</h2>
                <p>
                  We want you to be completely satisfied with your purchase. If you're not happy with your order, you
                  must communicate your intent to return within <strong>30 days of purchase</strong>.
                </p>
                <p className="mt-3">
                  To initiate a return, please contact our customer service team with your order number and reason for
                  return. Products must be in their original condition with all tags attached.
                </p>
                <p className="mt-3">
                  Once we receive and inspect the returned item, we'll process your refund or exchange within 5-7
                  business days.
                </p>
              </section>

              <section>
                <h2 className="font-serif text-2xl font-semibold text-foreground mb-3">Delivery Process</h2>
                <p>
                  Our delivery partner will contact you before delivery to confirm your availability. Please ensure
                  someone is available to receive the package during business hours.
                </p>
              </section>

              <section>
                <h2 className="font-serif text-2xl font-semibold text-foreground mb-3">Contact for Support</h2>
                <p>
                  If you have any questions about our terms and conditions, please contact us at info@truthhair.co.zw or
                  call +263 77 123 4567.
                </p>
              </section>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </CartProvider>
  )
}
