import React, { useState } from "react"
import { useSearchParams } from "react-router-dom"
import { Button } from "@/src/components/ui/Button"
import { Input } from "@/src/components/ui/Input"
import { Textarea } from "@/src/components/ui/Textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/src/components/ui/Card"
import { CheckCircle2 } from "lucide-react"

export function Booking() {
  const [searchParams] = useSearchParams()
  const initialService = searchParams.get("service") || ""
  
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: initialService,
    date: "",
    location: "",
    notes: ""
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate API call
    setTimeout(() => {
      setIsSubmitted(true)
    }, 1000)
  }

  const handleWhatsApp = () => {
    const text = `Hello Rockmotions Photos, I want to book a ${formData.service || 'shoot'} for ${formData.date || '[date]'}. My name is ${formData.name || '[name]'}.`
    window.open(`https://wa.me/2348168540799?text=${encodeURIComponent(text)}`, '_blank')
  }

  if (isSubmitted) {
    return (
      <div className="py-24 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex justify-center mb-6">
          <CheckCircle2 className="h-24 w-24 text-accent" />
        </div>
        <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">Booking Request Received</h1>
        <p className="text-xl text-muted-foreground mb-10">
          Thank you, {formData.name}. We have received your request and will get back to you within 24 hours to confirm details and pricing.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button onClick={() => setIsSubmitted(false)} variant="outline">Submit Another Request</Button>
          <Button onClick={handleWhatsApp} variant="accent">Follow up on WhatsApp</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6">Book a Session</h1>
          <p className="text-xl text-muted-foreground mb-10">
            Fill out the form below to check our availability and get a custom quote for your project.
          </p>
          
          <div className="space-y-8">
            <Card className="bg-secondary/30 border-border">
              <CardHeader>
                <CardTitle className="text-xl">Pricing Packages</CardTitle>
                <CardDescription>Starting prices for our core services</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center border-b border-border pb-4">
                  <div>
                    <h4 className="font-bold text-foreground">Basic Studio Session</h4>
                    <p className="text-sm text-muted-foreground">1 hr, 10 retouched photos</p>
                  </div>
                  <div className="font-serif font-bold text-accent">₦50,000</div>
                </div>
                <div className="flex justify-between items-center border-b border-border pb-4">
                  <div>
                    <h4 className="font-bold text-foreground">Event Coverage (Standard)</h4>
                    <p className="text-sm text-muted-foreground">4 hrs, unlimited digital photos</p>
                  </div>
                  <div className="font-serif font-bold text-accent">₦150,000</div>
                </div>
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="font-bold text-foreground">Wedding Premium Package</h4>
                    <p className="text-sm text-muted-foreground">Full day Photo + Video + Photobook</p>
                  </div>
                  <div className="font-serif font-bold text-accent">₦800,000+</div>
                </div>
              </CardContent>
            </Card>
            
            <div className="bg-accent/10 border border-accent/20 p-6 rounded-xl">
              <h3 className="font-serif font-bold text-lg mb-2 text-accent">Need an immediate response?</h3>
              <p className="text-muted-foreground mb-4 text-sm">Skip the form and chat with us directly on WhatsApp.</p>
              <Button onClick={handleWhatsApp} variant="outline" className="w-full border-accent text-accent hover:bg-accent hover:text-accent-foreground">
                Chat on WhatsApp
              </Button>
            </div>
          </div>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>Booking Form</CardTitle>
              <CardDescription>All fields marked with * are required.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium">Full Name *</label>
                    <Input id="name" name="name" required value={formData.name} onChange={handleChange} placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-sm font-medium">Phone Number *</label>
                    <Input id="phone" name="phone" required value={formData.phone} onChange={handleChange} placeholder="0801 234 5678" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">Email Address *</label>
                  <Input id="email" name="email" type="email" required value={formData.email} onChange={handleChange} placeholder="john@example.com" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="service" className="text-sm font-medium">Service Required *</label>
                    <select 
                      id="service" 
                      name="service" 
                      required 
                      value={formData.service} 
                      onChange={handleChange}
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    >
                      <option value="" disabled>Select a service</option>
                      <option value="weddings">Wedding Photography/Videography</option>
                      <option value="events">Event Coverage</option>
                      <option value="corporate">Corporate Shoot</option>
                      <option value="studio">Studio Session</option>
                      <option value="editing">Editing/Retouching</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="date" className="text-sm font-medium">Preferred Date *</label>
                    <Input id="date" name="date" type="date" required value={formData.date} onChange={handleChange} />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="location" className="text-sm font-medium">Event Location / Venue</label>
                  <Input id="location" name="location" value={formData.location} onChange={handleChange} placeholder="e.g., Landmark Event Centre, VI" />
                </div>

                <div className="space-y-2">
                  <label htmlFor="notes" className="text-sm font-medium">Additional Details</label>
                  <Textarea id="notes" name="notes" value={formData.notes} onChange={handleChange} placeholder="Tell us more about your vision, expected guest count, or specific requirements..." className="min-h-[120px]" />
                </div>

                <Button type="submit" variant="accent" className="w-full" size="lg">
                  Submit Request
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
