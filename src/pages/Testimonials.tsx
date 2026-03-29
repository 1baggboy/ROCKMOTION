import { Star, Quote } from "lucide-react"

export function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Aisha & Ibrahim",
      role: "Wedding Clients",
      content: "Rockmotions Photos exceeded our expectations! They captured every single emotion of our wedding day perfectly. The cinematic video still makes me cry every time I watch it. Highly recommended for any couple looking for premium quality.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1531123897727-8f129e1bfa8ea?q=80&w=1974&auto=format&fit=crop"
    },
    {
      id: 2,
      name: "Chinedu Okafor",
      role: "Event Organizer",
      content: "We hired them for our annual corporate gala, and the results were phenomenal. The team was professional, unobtrusive, and delivered the edited photos within 48 hours. They are now our official media partners.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1974&auto=format&fit=crop"
    },
    {
      id: 3,
      name: "Toluwani Adebayo",
      role: "Fashion Designer",
      content: "The studio session was an absolute vibe! The creative direction, the lighting, and the final retouched images were exactly what I needed for my new collection launch. Rockmotions understands the assignment.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop"
    },
    {
      id: 4,
      name: "The Martins Family",
      role: "Family Portraits",
      content: "Getting toddlers to sit still for a photoshoot is hard, but the team at Rockmotions was so patient and fun. We got the most beautiful candid family portraits. Thank you for preserving these memories.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=2070&auto=format&fit=crop"
    },
    {
      id: 5,
      name: "Kemi & Tunde",
      role: "Pre-Wedding Shoot",
      content: "We wanted something unique for our pre-wedding shoot, and they delivered a masterpiece. The locations they suggested were perfect, and the drone shots added that cinematic flair we wanted.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop"
    },
    {
      id: 6,
      name: "David O.",
      role: "CEO, TechStart",
      content: "Their corporate headshots are top-notch. They made our entire executive team look approachable yet highly professional. The turnaround time was impressive.",
      rating: 4,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop"
    }
  ]

  return (
    <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6">Client Stories</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Don't just take our word for it. Here's what our clients have to say about their experience with Rockmotions Photos.
        </p>
        <div className="flex items-center justify-center gap-2 mt-8">
          <div className="flex text-accent">
            {[...Array(5)].map((_, i) => <Star key={i} className="h-6 w-6 fill-current" />)}
          </div>
          <span className="text-lg font-medium ml-2">4.8/5 Average Rating</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonials.map((testimonial) => (
          <div key={testimonial.id} className="bg-secondary/30 border border-border rounded-2xl p-8 relative">
            <Quote className="absolute top-6 right-6 h-10 w-10 text-accent/20" />
            <div className="flex text-accent mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`h-4 w-4 ${i < testimonial.rating ? 'fill-current' : 'text-muted'}`} />
              ))}
            </div>
            <p className="text-muted-foreground mb-8 leading-relaxed italic">
              "{testimonial.content}"
            </p>
            <div className="flex items-center gap-4 mt-auto">
              <img 
                src={testimonial.image} 
                alt={testimonial.name} 
                className="h-12 w-12 rounded-full object-cover border-2 border-accent"
                referrerPolicy="no-referrer"
              />
              <div>
                <h4 className="font-serif font-bold text-foreground">{testimonial.name}</h4>
                <p className="text-sm text-accent">{testimonial.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
