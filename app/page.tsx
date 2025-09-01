"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"

export default function BeachwoodCandles() {
  const [selectedNotes, setSelectedNotes] = useState({
    top: "",
    heart: "",
    base: "",
  })
  const [strength, setStrength] = useState(50)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [customBlendName, setCustomBlendName] = useState("")

  const topNotes = ["Bergamot", "Lemon", "Eucalyptus", "Mint", "Orange"]
  const heartNotes = ["Rose", "Jasmine", "Lavender", "Geranium", "Ylang Ylang"]
  const baseNotes = ["Sandalwood", "Vanilla", "Cedarwood", "Musk", "Amber"]

  const products = [
    {
      title: "Scented Candles",
      description: "Hand-poured luxury candles with premium fragrances",
      image: "/elegant-black-candle-in-minimalist-setting.png",
      price: "MVR 450",
    },
    {
      title: "Room Sprays",
      description: "Instant fragrance for any space",
      image: "/elegant-room-spray-bottle-black-and-white.png",
      price: "MVR 280",
    },
    {
      title: "Make Your Own",
      description: "Create a personalized candle blend",
      image: "/candle-making-ingredients-and-tools-minimal.png",
      price: "MVR 650",
    },
  ]

  const navItems = ["Products", "Make Your Own", "About", "Contact"]

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId.toLowerCase().replace(" ", "-"))
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsMobileMenuOpen(false)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <motion.div whileHover={{ scale: 1.05 }} className="font-serif text-2xl font-bold">
              Beachwood Candles
            </motion.div>

            <div className="hidden md:flex space-x-8">
              {navItems.map((item) => (
                <motion.button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  whileHover={{ scale: 1.05 }}
                  className="text-foreground hover:text-muted-foreground transition-colors"
                >
                  {item}
                </motion.button>
              ))}
            </div>

            <button
              className="md:hidden flex flex-col space-y-1 p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <motion.span
                className="w-6 h-0.5 bg-foreground transition-all"
                animate={isMobileMenuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
              />
              <motion.span
                className="w-6 h-0.5 bg-foreground transition-all"
                animate={isMobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
              />
              <motion.span
                className="w-6 h-0.5 bg-foreground transition-all"
                animate={isMobileMenuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
              />
            </button>
          </div>

          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={isMobileMenuOpen ? { opacity: 1, height: "auto" } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden bg-background/95 backdrop-blur-md border-t border-border"
          >
            <div className="px-4 py-4 space-y-4">
              {navItems.map((item) => (
                <motion.button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="block text-foreground hover:text-muted-foreground transition-colors py-2 w-full text-left"
                  whileHover={{ x: 10 }}
                >
                  {item}
                </motion.button>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background/90" />
        <div className="absolute inset-0">
          <img
            src="/hero.png"
            alt="Luxury candles"
            className="w-full h-full object-cover"
          />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="relative z-10 text-center max-w-4xl mx-auto px-4"
        >
          <motion.h1
            className="font-serif text-5xl md:text-7xl font-bold mb-6 text-balance text-gray-300"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7 }}
          >
            Illuminate Your Space
          </motion.h1>
          <motion.p
            className="text-xl md:text-2xl mb-8 text-pretty text-slate-50"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.9 }}
          >
            Luxury candles and sprays, crafted for refined living
          </motion.p>
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.1 }}
          >
            <Button size="lg" className="text-lg px-8 py-3" onClick={() => scrollToSection("products")}>
              Shop Collection
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="text-lg px-8 py-3 bg-transparent"
              onClick={() => scrollToSection("make-your-own")}
            >
              Create Your Own
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">Our Collection</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Discover our carefully curated selection of premium fragrances
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <motion.div
                key={product.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ y: -10 }}
                className="group h-full"
              >
                <Card className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardContent className="p-6 flex-1 flex flex-col">
                    <h3 className="font-serif text-2xl font-semibold mb-2">{product.title}</h3>
                    <p className="text-muted-foreground mb-4 flex-1">{product.description}</p>
                    <div className="text-xl font-semibold mb-4">{product.price}</div>
                    <Button
                      variant="outline"
                      className="w-full bg-transparent"
                      onClick={() => {
                        if (product.title === "Scented Candles") {
                          window.location.href = "/scented-candles"
                        } else if (product.title === "Room Sprays") {
                          window.location.href = "/room-sprays"
                        } else {
                          scrollToSection("make-your-own")
                        }
                      }}
                    >
                      Explore {product.title}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Make Your Own Candle Section */}
      <section id="make-your-own" className="py-20 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">Create Your Signature Scent</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Blend your perfect fragrance with our interactive candle creator
            </p>
          </motion.div>

          <div className="flex flex-col xl:flex-row gap-16 items-center justify-center">
            {/* Candle Builder */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="w-full max-w-2xl space-y-8"
            >
              {/* Name Your Blend */}
              <div>
                <h3 className="font-serif text-2xl font-semibold mb-4">Name Your Blend</h3>
                <Input
                  placeholder="Enter a name for your custom blend..."
                  value={customBlendName}
                  onChange={(e) => setCustomBlendName(e.target.value)}
                  className="text-lg"
                />
              </div>

              {/* Top Notes */}
              <div>
                <h3 className="font-serif text-2xl font-semibold mb-4">Top Notes</h3>
                <div className="flex flex-wrap gap-2">
                  {topNotes.map((note) => (
                    <Badge
                      key={note}
                      variant={selectedNotes.top === note ? "default" : "outline"}
                      className="cursor-pointer hover:scale-105 transition-transform"
                      onClick={() => setSelectedNotes((prev) => ({ ...prev, top: note }))}
                    >
                      {note}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Heart Notes */}
              <div>
                <h3 className="font-serif text-2xl font-semibold mb-4">Heart Notes</h3>
                <div className="flex flex-wrap gap-2">
                  {heartNotes.map((note) => (
                    <Badge
                      key={note}
                      variant={selectedNotes.heart === note ? "default" : "outline"}
                      className="cursor-pointer hover:scale-105 transition-transform"
                      onClick={() => setSelectedNotes((prev) => ({ ...prev, heart: note }))}
                    >
                      {note}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Base Notes */}
              <div>
                <h3 className="font-serif text-2xl font-semibold mb-4">Base Notes</h3>
                <div className="flex flex-wrap gap-2">
                  {baseNotes.map((note) => (
                    <Badge
                      key={note}
                      variant={selectedNotes.base === note ? "default" : "outline"}
                      className="cursor-pointer hover:scale-105 transition-transform"
                      onClick={() => setSelectedNotes((prev) => ({ ...prev, base: note }))}
                    >
                      {note}
                    </Badge>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Preview */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex flex-col items-center justify-center w-full max-w-md"
            >
              <div className="relative mb-8">
                <motion.div
                  className="relative w-48 h-64 md:w-56 md:h-72"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Candle Jar */}
                  <div className="absolute bottom-0 w-full h-48 md:h-56 bg-gradient-to-b from-gray-100 to-gray-200 rounded-lg shadow-2xl border border-gray-300">
                    {/* Wax */}
                    <div className="absolute bottom-2 left-2 right-2 h-40 md:h-48 bg-gradient-to-b from-amber-50 to-amber-100 rounded-md">
                      {/* Wick */}
                      <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-0.5 h-8 bg-gray-800"></div>
                    </div>
                    {/* Label */}
                    <div className="absolute top-4 left-4 right-4 h-16 bg-white/80 rounded flex items-center justify-center">
                      <div className="text-center">
                        <p className="text-xs font-serif font-semibold">{customBlendName || "Custom Blend"}</p>
                        <p className="text-xs text-gray-600 mt-1">
                          {selectedNotes.top && selectedNotes.heart && selectedNotes.base
                            ? `${selectedNotes.top} • ${selectedNotes.heart} • ${selectedNotes.base}`
                            : "Select your notes"}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Animated Flame */}
                  <motion.div
                    className="absolute top-0 left-1/2 transform -translate-x-1/2"
                    animate={{
                      y: [0, -2, 0],
                      scale: [1, 1.1, 1],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "easeInOut",
                    }}
                  >
                    <svg width="24" height="32" viewBox="0 0 24 32" className="drop-shadow-lg">
                      <defs>
                        <radialGradient id="flameGradient" cx="50%" cy="80%" r="60%">
                          <stop offset="0%" stopColor="#FFD700" />
                          <stop offset="30%" stopColor="#FF8C00" />
                          <stop offset="70%" stopColor="#FF4500" />
                          <stop offset="100%" stopColor="#DC143C" />
                        </radialGradient>
                      </defs>
                      <motion.path
                        d="M12 2 C8 8, 4 12, 4 18 C4 24, 8 28, 12 28 C16 28, 20 24, 20 18 C20 12, 16 8, 12 2 Z"
                        fill="url(#flameGradient)"
                        animate={{
                          d: [
                            "M12 2 C8 8, 4 12, 4 18 C4 24, 8 28, 12 28 C16 28, 20 24, 20 18 C20 12, 16 8, 12 2 Z",
                            "M12 2 C9 8, 5 12, 5 18 C5 24, 8 28, 12 28 C16 28, 19 24, 19 18 C19 12, 15 8, 12 2 Z",
                            "M12 2 C8 8, 4 12, 4 18 C4 24, 8 28, 12 28 C16 28, 20 24, 20 18 C20 12, 16 8, 12 2 Z",
                          ],
                        }}
                        transition={{
                          duration: 1.5,
                          repeat: Number.POSITIVE_INFINITY,
                          ease: "easeInOut",
                        }}
                      />
                      {/* Inner flame highlight */}
                      <motion.ellipse
                        cx="12"
                        cy="20"
                        rx="3"
                        ry="6"
                        fill="#FFFF99"
                        opacity="0.8"
                        animate={{
                          ry: [6, 7, 6],
                          opacity: [0.8, 0.6, 0.8],
                        }}
                        transition={{
                          duration: 1,
                          repeat: Number.POSITIVE_INFINITY,
                          ease: "easeInOut",
                        }}
                      />
                    </svg>
                  </motion.div>

                  {/* Glow effect */}
                  <motion.div
                    className="absolute top-2 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-orange-300 rounded-full blur-md opacity-60"
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.6, 0.8, 0.6],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "easeInOut",
                    }}
                  />
                </motion.div>
              </div>

              <Card className="w-full p-6">
                <h3 className="font-serif text-2xl font-semibold mb-4 text-center">Your Blend</h3>
                <div className="space-y-3 text-center">
                  <p className="text-sm">
                    <strong>Top:</strong> {selectedNotes.top || "Select a note"}
                  </p>
                  <p className="text-sm">
                    <strong>Heart:</strong> {selectedNotes.heart || "Select a note"}
                  </p>
                  <p className="text-sm">
                    <strong>Base:</strong> {selectedNotes.base || "Select a note"}
                  </p>
                </div>
                <Button
                  className="w-full mt-6"
                  disabled={!selectedNotes.top || !selectedNotes.heart || !selectedNotes.base}
                >
                  Add to Cart - MVR 650
                </Button>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-8">Our Story</h2>
            <p className="text-xl text-muted-foreground mb-8 text-pretty">
              Beachwood Candles was born during one of the most challenging chapters of my life. While pregnant with my son, my family faced difficult times—my husband’s business had suffered, and many nights felt heavy with uncertainty. In the quiet hours, I found solace in creating with my hands. What began as a small act of comfort soon became a source of healing, hope, and love.

Every candle carries the spirit of those nights—gentle reminders that even in our hardest moments, beauty can emerge. Each flame represents resilience, warmth, and the quiet strength we hold as mothers, caregivers, and women. Though life can feel isolating, we are never truly alone. With love and courage, even the darkest seasons can be transformed into light.
            </p>
            <p className="text-lg text-muted-foreground text-pretty">
              From our signature scents to bespoke blends, we’re dedicated to infusing your home with luxury and personal expression.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Footer */}
      <footer id="contact" className="bg-foreground text-background py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h3 className="font-serif text-3xl font-bold mb-6">Get in Touch</h3>
              <p className="text-lg mb-8 opacity-90">
                Have questions about our products or need help creating your perfect blend? We'd love to hear from you.
              </p>
              <div className="space-y-4">
                <p>hello@beachwoodcandles.com</p>
                <p>Beachwood Studio</p>
                <p>Nikagas Magu 20164 Male, Maldives</p>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <form className="space-y-4">
                <Input placeholder="Your Name" className="bg-background text-foreground" />
                <Input type="email" placeholder="Your Email" className="bg-background text-foreground" />
                <Textarea placeholder="Your Message" rows={4} className="bg-background text-foreground" />
                <Button variant="secondary" className="w-full">
                  Send Message
                </Button>
              </form>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="border-t border-background/20 mt-12 pt-8 text-center"
          >
            <p className="opacity-70">© 2024 Beachwood Candles. All rights reserved.</p>
          </motion.div>
        </div>
      </footer>
    </div>
  )
}
