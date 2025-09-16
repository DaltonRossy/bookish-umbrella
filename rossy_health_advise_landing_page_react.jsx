import React from "react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 antialiased">
      <header className="bg-white shadow">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white font-bold">RH</div>
            <div>
              <h1 className="text-lg font-semibold">Rossy Health Advise</h1>
              <p className="text-sm text-gray-500">Private plans for individuals, families, small businesses & medical practices</p>
            </div>
          </div>

          <nav className="hidden md:flex gap-6 items-center text-sm">
            <a href="#services" className="hover:text-indigo-600">Services</a>
            <a href="#how-it-works" className="hover:text-indigo-600">How it Works</a>
            <a href="#testimonials" className="hover:text-indigo-600">Testimonials</a>
            <a href="#contact" className="bg-indigo-600 text-white px-4 py-2 rounded-md shadow-sm hover:opacity-95">Get a Quote</a>
          </nav>

          <div className="md:hidden">
            <button aria-label="open menu" className="text-indigo-600 font-medium">Menu</button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">
        <section className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold leading-tight">Better private health plans — lower costs, stronger benefits</h2>
            <p className="mt-4 text-gray-600">We help individuals, families, small businesses, and physician-owned practices secure private plan options with superior rates and richer benefits — without the confusion.</p>

            <ul className="mt-6 grid gap-3">
              <li className="inline-flex items-start gap-3">
                <div className="mt-1 w-8 h-8 rounded-md bg-indigo-50 flex items-center justify-center text-indigo-600 font-semibold">✓</div>
                <div>
                  <strong className="block">Customized plan matching</strong>
                  <span className="text-sm text-gray-600">We compare private carriers to find plans tailored to your needs.</span>
                </div>
              </li>
              <li className="inline-flex items-start gap-3">
                <div className="mt-1 w-8 h-8 rounded-md bg-indigo-50 flex items-center justify-center text-indigo-600 font-semibold">✓</div>
                <div>
                  <strong className="block">Transparent pricing</strong>
                  <span className="text-sm text-gray-600">Clear, upfront rates so you know exactly what you'll pay and get.</span>
                </div>
              </li>
              <li className="inline-flex items-start gap-3">
                <div className="mt-1 w-8 h-8 rounded-md bg-indigo-50 flex items-center justify-center text-indigo-600 font-semibold">✓</div>
                <div>
                  <strong className="block">Dedicated support</strong>
                  <span className="text-sm text-gray-600">Easy setup, onboarding, and ongoing service for you or your practice.</span>
                </div>
              </li>
            </ul>

            <div className="mt-8 flex gap-4 items-center">
              <a href="#contact" className="bg-indigo-600 text-white px-5 py-3 rounded-lg shadow">Get a Free Quote</a>
              <a href="tel:+12295695437" className="text-sm text-indigo-600">Call: (229) 569-5437</a>
            </div>

            <p className="mt-6 text-xs text-gray-500">Or email: <a href="mailto:Dalton.Rossy@gmail.com" className="underline">Dalton.Rossy@gmail.com</a></p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100">
            <h3 className="text-lg font-semibold">Quick Quote — Tell us the basics</h3>
            <p className="text-sm text-gray-500 mt-1">No obligations. Typical response within 24 hours.</p>

            <form className="mt-4 grid gap-3">
              <input className="border rounded-md px-3 py-2" placeholder="Full name" />
              <input className="border rounded-md px-3 py-2" placeholder="Email" defaultValue="Dalton.Rossy@gmail.com" />
              <input className="border rounded-md px-3 py-2" placeholder="Phone" defaultValue="(229) 569-5437" />
              <select className="border rounded-md px-3 py-2">
                <option>Individual</option>
                <option>Family</option>
                <option>Small Business</option>
                <option>Medical Practice</option>
              </select>
              <textarea className="border rounded-md px-3 py-2" rows={3} placeholder="A few details (number of employees, ages, coverage needs)"></textarea>
              <div className="flex gap-2">
                <button type="button" className="bg-indigo-600 text-white px-4 py-2 rounded-md">Request Quote</button>
                <button type="button" className="px-4 py-2 border rounded-md">Schedule Call</button>
              </div>
            </form>

            <p className="mt-4 text-xs text-gray-500">By sending, you agree to be contacted by Rossy Health Advise.</p>
          </div>
        </section>

        <section id="services" className="mt-16">
          <h3 className="text-2xl font-bold">Who we help</h3>
          <div className="mt-6 grid md:grid-cols-4 gap-6">
            <Card title="Individuals" desc="Affordable, high-value private plans with excellent provider networks." />
            <Card title="Families" desc="Family-friendly options with strong pediatric and preventive benefits." />
            <Card title="Small Businesses" desc="Group-pricing strategies and employer-friendly benefits that help recruit and retain staff." />
            <Card title="Medical Practices" desc="Plans designed for physician-owned practices and their staff—competitive rates and physician-friendly networks." />
          </div>
        </section>

        <section id="how-it-works" className="mt-16">
          <h3 className="text-2xl font-bold">How it works</h3>
          <ol className="mt-4 space-y-4 list-decimal list-inside text-gray-700">
            <li><strong>Talk:</strong> We gather basic details about needs and budget.</li>
            <li><strong>Compare:</strong> We run private carriers and plans against your requirements.</li>
            <li><strong>Select:</strong> Choose the plan that balances price, benefits, and network.</li>
            <li><strong>Enroll & Support:</strong> We help with enrollment, onboarding, and ongoing support.</li>
          </ol>
        </section>

        <section id="testimonials" className="mt-16">
          <h3 className="text-2xl font-bold">What clients say</h3>
          <div className="mt-6 grid md:grid-cols-3 gap-6">
            <Testimonial quote="Saved our small clinic over $14k annually while improving benefits." who="Dr. S. — Clinic Owner" />
            <Testimonial quote="Better coverage for our family and a lower monthly bill." who="M. H. — Parent" />
            <Testimonial quote="Fast, transparent, and actually easy to use." who="T. R. — Small business owner" />
          </div>
        </section>

        <section id="contact" className="mt-16 bg-white p-8 rounded-2xl shadow-md border border-gray-100">
          <h3 className="text-2xl font-bold">Contact Rossy Health Advise</h3>
          <p className="mt-2 text-gray-600">Ready to get better private coverage? Reach out directly.</p>

          <div className="mt-6 grid md:grid-cols-2 gap-6 items-center">
            <div>
              <p className="text-sm">Call: <a href="tel:+12295695437" className="font-medium">(229) 569-5437</a></p>
              <p className="text-sm mt-1">Email: <a href="mailto:Dalton.Rossy@gmail.com" className="font-medium underline">Dalton.Rossy@gmail.com</a></p>
              <p className="text-sm mt-2 text-gray-500">Hours: Mon–Fri, 9am–6pm</p>

              <div className="mt-6 flex gap-3">
                <a href="tel:+12295695437" className="px-4 py-2 rounded-md border">Call Now</a>
                <a href="mailto:Dalton.Rossy@gmail.com" className="px-4 py-2 rounded-md border">Email</a>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4 text-sm">
              <strong>Quick note:</strong>
              <p className="mt-2 text-gray-600">We often find better private-plan rates for clients with clean claims histories and flexible network preferences. Tell us your goals and we'll show options.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t mt-12">
        <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between text-sm text-gray-600">
          <div>© {new Date().getFullYear()} Rossy Health Advise</div>
          <div className="mt-2 md:mt-0">
            <a href="mailto:Dalton.Rossy@gmail.com" className="mr-4 underline">Dalton.Rossy@gmail.com</a>
            <a href="tel:+12295695437">(229) 569-5437</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function Card({ title, desc }) {
  return (
    <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
      <h4 className="font-semibold">{title}</h4>
      <p className="mt-2 text-sm text-gray-600">{desc}</p>
    </div>
  );
}

function Testimonial({ quote, who }) {
  return (
    <blockquote className="bg-white p-5 rounded-lg border border-gray-100 shadow-sm">
      <p className="italic">"{quote}"</p>
      <footer className="mt-3 text-xs text-gray-500">— {who}</footer>
    </blockquote>
  );
}
