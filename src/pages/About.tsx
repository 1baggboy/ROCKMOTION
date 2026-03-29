export function About() {
  return (
    <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6">
            The Visionaries Behind <span className="text-accent italic">The Lens</span>
          </h1>
          <div className="space-y-6 text-lg text-muted-foreground">
            <p>
              Rockmotions Photos is a premium photography and videography agency based in the heart of Lagos, Nigeria. Founded on the belief that every moment holds a unique story, we dedicate ourselves to capturing the raw emotion, beauty, and authenticity of your experiences.
            </p>
            <p>
              With over a decade of combined experience, our team of passionate creatives specializes in weddings, corporate events, and high-end studio portraiture. We don't just take pictures; we craft visual legacies.
            </p>
            <p>
              Our approach is unobtrusive yet intimate, blending photojournalism with fine art photography to deliver a gallery that feels both natural and cinematic.
            </p>
          </div>
          
          <div className="mt-12 grid grid-cols-2 gap-8 border-t border-border pt-8">
            <div>
              <h4 className="text-3xl font-serif font-bold text-accent mb-2">10+</h4>
              <p className="text-sm uppercase tracking-wider text-muted-foreground">Years Experience</p>
            </div>
            <div>
              <h4 className="text-3xl font-serif font-bold text-accent mb-2">100%</h4>
              <p className="text-sm uppercase tracking-wider text-muted-foreground">Client Satisfaction</p>
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="aspect-[3/4] rounded-2xl overflow-hidden border border-border">
            <img 
              src="https://images.unsplash.com/photo-1554046920-90dcac824ba0?q=80&w=1974&auto=format&fit=crop" 
              alt="Photographer at work" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-8 -left-8 bg-card border border-border p-8 rounded-2xl shadow-2xl max-w-xs hidden md:block">
            <p className="font-serif text-xl italic mb-4">"Photography is the story I fail to put into words."</p>
            <p className="text-sm text-accent font-bold uppercase tracking-wider">— Lead Photographer</p>
          </div>
        </div>
      </div>
    </div>
  )
}
