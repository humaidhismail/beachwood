"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

export default function RoomSprays() {
  const sprays = [
    {
      name: "Fresh Linen",
      description: "Clean, crisp scent reminiscent of sun-dried linens",
      price: "MVR 280",
      image: "/elegant-room-spray-bottle-black-and-white.png",
      notes: ["Cotton", "Fresh Air", "Light Musk"],
      volume: "100ml",
    },
    {
      name: "Tropical Paradise",
      description: "Exotic blend of coconut, pineapple, and ocean breeze",
      price: "MVR 320",
      image: "/elegant-room-spray-bottle-black-and-white.png",
      notes: ["Coconut", "Pineapple", "Ocean Breeze"],
      volume: "100ml",
    },
    {
      name: "Lavender Fields",
      description: "Calming lavender with hints of chamomile and sage",
      price: "MVR 300",
      image: "/elegant-room-spray-bottle-black-and-white.png",
      notes: ["Lavender", "Chamomile", "Sage"],
      volume: "100ml",
    },
    {
      name: "Citrus Burst",
      description: "Energizing blend of orange, grapefruit, and mint",
      price: "MVR 290",
      image: "/elegant-room-spray-bottle-black-and-white.png",
      notes: ["Orange", "Grapefruit", "Mint"],
      volume: "100ml",
    },
    {
      name: "Woodland Escape",
      description: "Earthy pine and cedar with fresh mountain air",
      price: "MVR 310",
      image: "/elegant-room-spray-bottle-black-and-white.png",
      notes: ["Pine", "Cedar", "Mountain Air"],
      volume: "100ml",
    },
    {
      name: "Vanilla Spice",
      description: "Warm vanilla with cinnamon and nutmeg accents",
      price: "MVR 330",
      image: "/elegant-room-spray-bottle-black-and-white.png",
      notes: ["Vanilla", "Cinnamon", "Nutmeg"],
      volume: "100ml",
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
            <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6">Room Sprays</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Instant fragrance transformation for any space with our premium room spray collection
            </p>
          </motion.div>
        </div>
      </section>

      {/* Sprays Grid */}
      <section className="pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sprays.map((spray, index) => (
              <motion.div
                key={spray.name}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group"
              >
                <Card className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={spray.image || "/placeholder.svg"}
                      alt={spray.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardContent className="p-6 flex-1 flex flex-col">
                    <h3 className="font-serif text-2xl font-semibold mb-2">{spray.name}</h3>
                    <p className="text-muted-foreground mb-4 flex-1">{spray.description}</p>

                    <div className="mb-4">
                      <p className="text-sm font-medium mb-2">Fragrance Notes:</p>
                      <div className="flex flex-wrap gap-1">
                        {spray.notes.map((note) => (
                          <Badge key={note} variant="outline" className="text-xs">
                            {note}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex justify-between items-center mb-4">
                      <span className="text-xl font-semibold">{spray.price}</span>
                      <span className="text-sm text-muted-foreground">{spray.volume}</span>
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
