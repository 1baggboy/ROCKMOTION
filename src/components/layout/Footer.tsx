import { Link } from "react-router-dom"
import { Camera, Instagram, MapPin, Phone, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-secondary border-t border-border pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <Camera className="h-8 w-8 text-accent" />
              <span className="font-serif text-2xl font-bold tracking-tight">
                ROCKMOTIONS
              </span>
            </Link>
            <p className="text-muted-foreground text-sm">
              Premium photography & videography for weddings, events & brands based in Lagos, Nigeria. Capturing moments that last forever.
            </p>
          </div>

          <div>
            <h4 className="font-serif text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-muted-foreground hover:text-accent text-sm">About Us</Link></li>
              <li><Link to="/services" className="text-muted-foreground hover:text-accent text-sm">Services</Link></li>
              <li><Link to="/portfolio" className="text-muted-foreground hover:text-accent text-sm">Portfolio</Link></li>
              <li><Link to="/booking" className="text-muted-foreground hover:text-accent text-sm">Book a Session</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-muted-foreground">
                <MapPin className="h-5 w-5 text-accent shrink-0" />
                <span>64 Idimu Road, Opposite Gowon Estate Mokola Bus Stop, Egbeda, Alimosho, Lagos, Nigeria</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <Phone className="h-5 w-5 text-accent shrink-0" />
                <span>0816 854 0799</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <Mail className="h-5 w-5 text-accent shrink-0" />
                <span>hello@rockmotions.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg font-semibold mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="#" className="h-10 w-10 rounded-full bg-background flex items-center justify-center text-muted-foreground hover:text-accent hover:border-accent border border-border transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              {/* Add more social icons as needed */}
            </div>
            <div className="mt-6">
              <p className="text-sm text-muted-foreground mb-2">Open 24 hours</p>
              <div className="flex items-center gap-1 text-accent">
                <span className="text-lg">★</span>
                <span className="text-lg">★</span>
                <span className="text-lg">★</span>
                <span className="text-lg">★</span>
                <span className="text-lg">★</span>
                <span className="text-sm text-foreground ml-1">4.8+ Google Rating</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Rockmotions Photos. All rights reserved.
          </p>
          <div className="flex gap-4 text-sm text-muted-foreground">
            <Link to="#" className="hover:text-accent">Privacy Policy</Link>
            <Link to="#" className="hover:text-accent">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
