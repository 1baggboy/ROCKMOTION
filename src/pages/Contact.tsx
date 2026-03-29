import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter } from "lucide-react"
import { Button } from "@/src/components/ui/Button"
import { Input } from "@/src/components/ui/Input"
import { Textarea } from "@/src/components/ui/Textarea"
import { Card, CardContent } from "@/src/components/ui/Card"

export function Contact() {
  const handleWhatsApp = () => {
    window.open(`https://wa.me/2348168540799?text=Hello%20Rockmotions%20Photos,%20I%20would%20like%20to%20make%20an%20inquiry.`, '_blank')
  }

  return (
    <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6">Get in Touch</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          We'd love to hear from you. Whether you have a question about our services, pricing, or want to book a session, our team is ready to answer all your questions.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div className="space-y-12">
          <div>
            <h3 className="text-2xl font-serif font-bold mb-6">Contact Information</h3>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                  <MapPin className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Our Studio</h4>
                  <p className="text-muted-foreground">
                    64 Idimu Road, Opposite Gowon Estate Mokola Bus Stop,<br />
                    Egbeda, Alimosho, Lagos, Nigeria
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                  <Phone className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Phone & WhatsApp</h4>
                  <p className="text-muted-foreground mb-2">0816 854 0799</p>
                  <Button onClick={handleWhatsApp} variant="outline" size="sm" className="border-accent text-accent hover:bg-accent hover:text-accent-foreground">
                    Chat on WhatsApp
                  </Button>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                  <Mail className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Email</h4>
                  <p className="text-muted-foreground">hello@rockmotions.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                  <Clock className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Business Hours</h4>
                  <p className="text-muted-foreground">Open 24 hours for bookings and inquiries.</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-serif font-bold mb-6">Follow Us</h3>
            <div className="flex gap-4">
              <a href="#" className="h-12 w-12 rounded-full bg-secondary flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors">
                <Instagram className="h-6 w-6" />
              </a>
              <a href="#" className="h-12 w-12 rounded-full bg-secondary flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors">
                <Facebook className="h-6 w-6" />
              </a>
              <a href="#" className="h-12 w-12 rounded-full bg-secondary flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors">
                <Twitter className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>

        <div>
          <Card className="bg-secondary/30 border-border">
            <CardContent className="p-8">
              <h3 className="text-2xl font-serif font-bold mb-6">Send us a Message</h3>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium">Your Name</label>
                  <Input id="name" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">Email Address</label>
                  <Input id="email" type="email" placeholder="john@example.com" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="subject" className="text-sm font-medium">Subject</label>
                  <Input id="subject" placeholder="General Inquiry" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium">Message</label>
                  <Textarea id="message" placeholder="How can we help you?" className="min-h-[150px]" />
                </div>
                <Button type="submit" variant="accent" className="w-full" size="lg">
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Map Embed Simulation */}
      <div className="mt-24 rounded-2xl overflow-hidden border border-border h-[400px] bg-secondary relative">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center p-6 bg-background/80 backdrop-blur-md rounded-xl border border-border">
            <MapPin className="h-10 w-10 text-accent mx-auto mb-4" />
            <h3 className="font-serif font-bold text-xl mb-2">Rockmotions Photos Studio</h3>
            <p className="text-muted-foreground">64 Idimu Road, Opposite Gowon Estate Mokola Bus Stop,<br />Egbeda, Alimosho, Lagos</p>
            <Button variant="outline" className="mt-4 border-accent text-accent hover:bg-accent hover:text-accent-foreground" onClick={() => window.open('https://maps.google.com/?q=64+Idimu+Road,+Egbeda,+Lagos', '_blank')}>
              Get Directions
            </Button>
          </div>
        </div>
        {/* In a real app, you'd embed a Google Map iframe here */}
        <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop" alt="Map" className="w-full h-full object-cover opacity-20" />
      </div>
    </div>
  )
}
