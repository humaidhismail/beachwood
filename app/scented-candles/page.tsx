"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

export default function ScentedCandles() {
  const candles = [
    {
      name: "Ocean Breeze",
      description: "Fresh marine notes with hints of sea salt and driftwood",
      price: "MVR 450",
      image: "/elegant-black-candle-in-minimalist-setting.png",
      notes: ["Sea Salt", "Marine", "Driftwood"],
      burnTime: "45 hours",
    },
    {
      name: "Vanilla Dreams",
      description: "Rich vanilla bean with warm amber undertones",
      price: "MVR 480",
      image: "/elegant-black-candle-in-minimalist-setting.png",
      notes: ["Vanilla Bean", "Amber", "Sandalwood"],
      burnTime: "50 hours",
    },
    {
      name: "Citrus Grove",
      description: "Bright bergamot and lemon with fresh eucalyptus",
      price: "MVR 420",
      image: "/elegant-black-candle-in-minimalist-setting.png",
      notes: ["Bergamot", "Lemon", "Eucalyptus"],
      burnTime: "40 hours",
    },
    {
      name: "Midnight Garden",
      description: "Mysterious blend of jasmine and dark musk",
      price: "MVR 520",
      image: "/elegant-black-candle-in-minimalist-setting.png",
      notes: ["Jasmine", "Dark Musk", "Cedar"],
      burnTime: "55 hours",
    },
    {
      name: "Cozy Cabin",
      description: "Warm cedarwood with hints of pine and smoke",
      price: "MVR 460",
      image: "/elegant-black-candle-in-minimalist-setting.png",
      notes: ["Cedarwood", "Pine", "Smoke"],
      burnTime: "48 hours",
    },
    {
      name: "Rose Petals",
      description: "Delicate rose with soft peony and white tea",
      price: "MVR 490",
      image: "/elegant-black-candle-in-minimalist-setting.png",
      notes: ["Rose", "Peony", "White Tea"],
      burnTime: "52 hours",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="font-serif text-2xl font-bold hover:scale-105 transition-transform">
              Beachwood Candles
            </Link>
            <Link href="/" className="text-foreground hover:text-muted-foreground transition-colors">
              ← Back to Home
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6">Scented Candles</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Hand-poured luxury candles crafted with premium soy wax and carefully selected fragrances
            </p>
          </motion.div>
        </div>
      </section>

      {/* Candles Grid */}
      <section className="pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {candles.map((candle, index) => (
              <motion.div
                key={candle.name}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group"
              >
                <Card className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={candle.image || "/placeholder.svg"}
                      alt={candle.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardContent className="p-6 flex-1 flex flex-col">
                    <h3 className="font-serif text-2xl font-semibold mb-2">{candle.name}</h3>
                    <p className="text-muted-foreground mb-4 flex-1">{candle.description}</p>

                    <div className="mb-4">
                      <p className="text-sm font-medium mb-2">Fragrance Notes:</p>
                      <div className="flex flex-wrap gap-1">
                        {candle.notes.map((note) => (
                          <Badge key={note} variant="outline" className="text-xs">
                            {note}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex justify-between items-center mb-4">
                      <span className="text-xl font-semibold">{candle.price}</span>
                      <span className="text-sm text-muted-foreground">{candle.burnTime}</span>
                    </div>

                    <Button className="w-full">Add to Cart</Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
