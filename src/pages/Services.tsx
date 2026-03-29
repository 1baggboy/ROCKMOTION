import { Link } from "react-router-dom"
import { Button } from "@/src/components/ui/Button"
import { Camera, Video, Edit3, Users, Building, CheckCircle2 } from "lucide-react"

export function Services() {
  const services = [
    {
      id: "weddings",
      title: "Wedding Photography & Videography",
      icon: <Users className="h-8 w-8 text-accent" />,
      description: "Comprehensive coverage of your special day, from pre-wedding shoots to the final dance. We capture the raw emotions, the intricate details, and the joyous celebrations.",
      deliverables: ["Full day coverage", "High-res edited photos", "Cinematic highlight film", "Online gallery", "Premium photo book"],
      image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=2070&auto=format&fit=crop"
    },
    {
      id: "events",
      title: "Event Coverage",
      icon: <Camera className="h-8 w-8 text-accent" />,
      description: "Professional documentation of birthdays, anniversaries, concerts, and social gatherings. We ensure no significant moment goes unnoticed.",
      deliverables: ["Flexible hourly coverage", "Candid & posed shots", "Quick turnaround time", "Digital download link"],
      image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069&auto=format&fit=crop"
    },
    {
      id: "corporate",
      title: "Corporate Photography & Videography",
      icon: <Building className="h-8 w-8 text-accent" />,
      description: "Elevate your brand image with professional headshots, office culture photography, and promotional videos tailored for your business needs.",
      deliverables: ["Executive headshots", "Brand documentary", "Product photography", "Commercial usage rights"],
      image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=2070&auto=format&fit=crop"
    },
    {
      id: "studio",
      title: "Studio Shoots",
      icon: <Camera className="h-8 w-8 text-accent" />,
      description: "Controlled environment photography for fashion, maternity, family portraits, and creative concepts in our state-of-the-art studio in Egbeda.",
      deliverables: ["Multiple outfit changes", "Professional lighting setup", "Retouched final images", "Creative direction"],
      image: "https://images.unsplash.com/photo-1532703108233-69111d554cb4?q=80&w=1974&auto=format&fit=crop"
    },
    {
      id: "editing",
      title: "Video Editing & Photo Retouching",
      icon: <Edit3 className="h-8 w-8 text-accent" />,
      description: "Expert post-production services to enhance your existing media. We offer color grading, skin retouching, and narrative video editing.",
      deliverables: ["Color correction & grading", "Blemish removal", "Audio mixing for video", "Format optimization"],
      image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=2070&auto=format&fit=crop"
    }
  ]

  return (
    <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-20">
        <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6">Our Services</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Tailored visual solutions designed to meet your specific needs and exceed your expectations.
        </p>
      </div>

      <div className="space-y-24">
        {services.map((service, index) => (
          <div key={service.id} className={`flex flex-col md:flex-row gap-12 items-center ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
            <div className="w-full md:w-1/2">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-border">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <div className="w-full md:w-1/2 space-y-6">
              <div className="flex items-center gap-4 mb-4">
                {service.icon}
                <h2 className="text-3xl font-serif font-bold">{service.title}</h2>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {service.description}
              </p>
              
              <div className="bg-secondary/50 p-6 rounded-xl border border-border">
                <h4 className="font-serif font-semibold text-lg mb-4">Key Deliverables:</h4>
                <ul className="space-y-3">
                  {service.deliverables.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-muted-foreground">
                      <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="pt-4">
                <Button asChild size="lg" variant="accent">
                  <Link to={`/booking?service=${service.id}`}>Book this Service</Link>
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
