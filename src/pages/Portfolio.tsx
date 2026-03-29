import { useState } from "react"
import { Camera, Play } from "lucide-react"

export function Portfolio() {
  const [filter, setFilter] = useState("all")

  const categories = [
    { id: "all", label: "All Work" },
    { id: "weddings", label: "Weddings" },
    { id: "events", label: "Events" },
    { id: "corporate", label: "Corporate" },
    { id: "studio", label: "Studio" },
  ]

  const portfolioItems = [
    { id: 1, category: "weddings", type: "photo", url: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop", title: "The Adebayos" },
    { id: 2, category: "studio", type: "photo", url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop", title: "Fashion Editorial" },
    { id: 3, category: "events", type: "photo", url: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=2069&auto=format&fit=crop", title: "Lagos Tech Fest" },
    { id: 4, category: "weddings", type: "video", url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=2069&auto=format&fit=crop", title: "Tola & Femi Cinematic" },
    { id: 5, category: "corporate", type: "photo", url: "https://images.unsplash.com/photo-1556761175-5973dc0f32d7?q=80&w=1932&auto=format&fit=crop", title: "GTBank Campaign" },
    { id: 6, category: "studio", type: "photo", url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop", title: "Executive Portraits" },
    { id: 7, category: "weddings", type: "photo", url: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?q=80&w=2070&auto=format&fit=crop", title: "Traditional Engagement" },
    { id: 8, category: "events", type: "photo", url: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2070&auto=format&fit=crop", title: "AfroNation Concert" },
    { id: 9, category: "corporate", type: "video", url: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop", title: "Startup Documentary" },
  ]

  const filteredItems = filter === "all" ? portfolioItems : portfolioItems.filter(item => item.category === filter)

  return (
    <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6">Our Portfolio</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
          A curated selection of our finest work across various disciplines.
        </p>
        
        <div className="flex flex-wrap justify-center gap-4">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-colors border ${
                filter === cat.id 
                  ? "bg-accent text-accent-foreground border-accent" 
                  : "bg-transparent text-muted-foreground border-border hover:border-accent hover:text-accent"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <div key={item.id} className="group relative aspect-square overflow-hidden rounded-xl bg-secondary">
            <img 
              src={item.url} 
              alt={item.title} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-accent text-xs font-bold uppercase tracking-wider mb-1">{item.category}</p>
                  <h3 className="text-xl font-serif font-bold text-white">{item.title}</h3>
                </div>
                <div className="h-10 w-10 rounded-full bg-accent/20 backdrop-blur-sm flex items-center justify-center text-accent">
                  {item.type === 'video' ? <Play className="h-5 w-5 ml-1" /> : <Camera className="h-5 w-5" />}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
