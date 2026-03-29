import { Link } from "react-router-dom"
import { Button } from "@/src/components/ui/Button"
import { Camera, Video, Star, Clock, MapPin, ArrowRight } from "lucide-react"

export function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=2069&auto=format&fit=crop" 
            alt="Wedding Photography" 
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-16">
          <span className="text-accent font-medium tracking-widest uppercase text-sm mb-4 block">
            Premium Photography & Videography
          </span>
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 leading-tight">
            Capturing Moments That <span className="text-accent italic">Last Forever</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Elevating your weddings, events, and brand stories with cinematic visuals and timeless elegance in Lagos, Nigeria.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="lg" variant="accent" className="w-full sm:w-auto text-lg px-8">
              <Link to="/booking">Book a Session</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="w-full sm:w-auto text-lg px-8">
              <Link to="/portfolio">View Portfolio</Link>
            </Button>
            <Button asChild size="lg" variant="ghost" className="w-full sm:w-auto text-lg px-8 border border-transparent hover:border-accent">
              <a href="https://wa.me/2348168540799?text=Hello%20Rockmotions%20Photos,%20I%20would%20like%20to%20make%20an%20inquiry." target="_blank" rel="noopener noreferrer">
                WhatsApp Us
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-12 border-y border-border bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="flex flex-col items-center justify-center space-y-2">
              <Star className="h-8 w-8 text-accent mb-2" />
              <h3 className="text-2xl font-serif font-bold">4.8+</h3>
              <p className="text-sm text-muted-foreground uppercase tracking-wider">Google Rating</p>
            </div>
            <div className="flex flex-col items-center justify-center space-y-2">
              <Clock className="h-8 w-8 text-accent mb-2" />
              <h3 className="text-2xl font-serif font-bold">24/7</h3>
              <p className="text-sm text-muted-foreground uppercase tracking-wider">Availability</p>
            </div>
            <div className="flex flex-col items-center justify-center space-y-2">
              <MapPin className="h-8 w-8 text-accent mb-2" />
              <h3 className="text-2xl font-serif font-bold">Lagos</h3>
              <p className="text-sm text-muted-foreground uppercase tracking-wider">Based Studio</p>
            </div>
            <div className="flex flex-col items-center justify-center space-y-2">
              <Camera className="h-8 w-8 text-accent mb-2" />
              <h3 className="text-2xl font-serif font-bold">500+</h3>
              <p className="text-sm text-muted-foreground uppercase tracking-wider">Events Covered</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4">Our Expertise</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We specialize in creating stunning visual narratives across various domains.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Weddings",
                desc: "Cinematic storytelling of your special day, capturing every emotion and detail.",
                icon: <Camera className="h-10 w-10 text-accent" />,
                img: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop"
              },
              {
                title: "Corporate Events",
                desc: "Professional coverage for conferences, brand activations, and company retreats.",
                icon: <Video className="h-10 w-10 text-accent" />,
                img: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=2069&auto=format&fit=crop"
              },
              {
                title: "Studio Shoots",
                desc: "High-end portraiture, fashion, and product photography in our controlled environment.",
                icon: <Camera className="h-10 w-10 text-accent" />,
                img: "https://images.unsplash.com/photo-1604076913837-52ab5629fba9?q=80&w=1974&auto=format&fit=crop"
              }
            ].map((service, i) => (
              <div key={i} className="group relative overflow-hidden rounded-2xl border border-border bg-card transition-all hover:border-accent">
                <div className="aspect-[4/3] overflow-hidden">
                  <img 
                    src={service.img} 
                    alt={service.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-8">
                  <div className="mb-4">{service.icon}</div>
                  <h3 className="text-2xl font-serif font-bold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground mb-6">{service.desc}</p>
                  <Link to="/services" className="inline-flex items-center text-accent font-medium hover:text-accent/80 transition-colors">
                    Learn more <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-accent/10"></div>
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-serif font-bold mb-6">Ready to create magic?</h2>
          <p className="text-xl text-muted-foreground mb-10">
            Let's discuss your vision and how we can bring it to life through our lenses.
          </p>
          <Button asChild size="lg" variant="accent" className="text-lg px-10 py-6 rounded-full">
            <Link to="/booking">Start Your Journey</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
