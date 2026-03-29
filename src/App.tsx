/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import { Layout } from "@/src/components/layout/Layout"
import { Home } from "@/src/pages/Home"
import { About } from "@/src/pages/About"
import { Services } from "@/src/pages/Services"
import { Portfolio } from "@/src/pages/Portfolio"
import { Booking } from "@/src/pages/Booking"
import { Testimonials } from "@/src/pages/Testimonials"
import { Contact } from "@/src/pages/Contact"

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="portfolio" element={<Portfolio />} />
          <Route path="booking" element={<Booking />} />
          <Route path="testimonials" element={<Testimonials />} />
          <Route path="contact" element={<Contact />} />
        </Route>
      </Routes>
    </Router>
  )
}
