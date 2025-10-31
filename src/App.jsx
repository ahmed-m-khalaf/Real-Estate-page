import { useState } from 'react'

function App() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const featuredProperties = [
    {
      id: 1,
      title: 'Luxury apartment with river view',
      location: 'Zamalek, Cairo',
      price: 'EGP 5,200,000',
      beds: 3,
      baths: 2,
      area: '180 m²',
      image:
        'https://images.unsplash.com/photo-1523217582562-09d0def993a6?q=80&w=1600&auto=format&fit=crop',
    },
    {
      id: 2,
      title: 'Modern villa with private garden',
      location: 'Sheikh Zayed, Giza',
      price: 'EGP 12,800,000',
      beds: 5,
      baths: 4,
      area: '420 m²',
      image:
        'https://images.unsplash.com/photo-1616596871331-16f06b0c9b0b?q=80&w=1600&auto=format&fit=crop',
    },
    {
      id: 3,
      title: 'Fully furnished studio',
      location: 'New Cairo, Fifth Settlement',
      price: 'EGP 12,500 / month',
      beds: 1,
      baths: 1,
      area: '65 m²',
      image:
        'https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1600&auto=format&fit=crop',
    },
  ]
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-800">
      {/* Navbar */}
      <header className="sticky top-0 z-20 backdrop-blur supports-[backdrop-filter]:bg-white/70 bg-white/80 border-b border-slate-200/60">
        <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <a href="#home" className="flex items-center gap-2">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-tr from-indigo-500 to-sky-400 text-white font-semibold">R</span>
              <div className="flex flex-col leading-tight">
                <span className="text-lg font-semibold tracking-tight">RealEase</span>
                <span className="text-[11px] text-slate-500">By Ahmed M. Khalaf – Canada & Scandinavia</span>
              </div>
            </a>
            <div className="hidden md:flex items-center gap-8 text-sm font-medium">
              <a href="#home" className="text-slate-600 hover:text-slate-900 transition-colors">Home</a>
              <a href="#listings" className="text-slate-600 hover:text-slate-900 transition-colors">Listings</a>
              <a href="#features" className="text-slate-600 hover:text-slate-900 transition-colors">Features</a>
              <a href="#testimonials" className="text-slate-600 hover:text-slate-900 transition-colors">Testimonials</a>
              <a href="#contact" className="text-slate-600 hover:text-slate-900 transition-colors">Contact</a>
            </div>
            <button
              type="button"
              aria-label="Toggle menu"
              className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-slate-700 hover:bg-slate-100"
              onClick={() => setMobileOpen((o) => !o)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
                {mobileOpen ? (
                  <path fillRule="evenodd" d="M5.47 5.47a.75.75 0 0 1 1.06 0L12 10.94l5.47-5.47a.75.75 0 1 1 1.06 1.06L13.06 12l5.47 5.47a.75.75 0 1 1-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 0 1-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
                ) : (
                  <path fillRule="evenodd" d="M3.75 5.75A.75.75 0 0 1 4.5 5h15a.75.75 0 0 1 0 1.5H4.5a.75.75 0 0 1-.75-.75Zm0 6A.75.75 0 0 1 4.5 11h15a.75.75 0 0 1 0 1.5H4.5a.75.75 0 0 1-.75-.75Zm0 6a.75.75 0 0 1 .75-.75h15a.75.75 0 0 1 0 1.5H4.5a.75.75 0 0 1-.75-.75Z" clipRule="evenodd" />
                )}
              </svg>
            </button>
          </div>
          {mobileOpen && (
            <div className="md:hidden pb-4">
              <div className="mt-2 grid gap-2 rounded-lg border border-slate-200 bg-white p-3 shadow-sm">
                <a onClick={() => setMobileOpen(false)} href="#home" className="rounded-md px-3 py-2 text-slate-700 hover:bg-slate-50">Home</a>
                <a onClick={() => setMobileOpen(false)} href="#listings" className="rounded-md px-3 py-2 text-slate-700 hover:bg-slate-50">Listings</a>
                <a onClick={() => setMobileOpen(false)} href="#features" className="rounded-md px-3 py-2 text-slate-700 hover:bg-slate-50">Features</a>
                <a onClick={() => setMobileOpen(false)} href="#testimonials" className="rounded-md px-3 py-2 text-slate-700 hover:bg-slate-50">Testimonials</a>
                <a onClick={() => setMobileOpen(false)} href="#contact" className="rounded-md px-3 py-2 text-slate-700 hover:bg-slate-50">Contact</a>
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Hero + Search */}
      <section id="home" className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="pointer-events-none absolute -top-24 left-1/2 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-indigo-200 to-sky-100 opacity-70 blur-3xl" />
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900">
              Live smarter. Decide faster.
            </h1>
            <p className="mt-5 text-lg sm:text-xl text-slate-600">
              RealEase — by Ahmed M. Khalaf. Curated properties in Canada and select Scandinavian countries with accurate details and a transparent experience.
            </p>
          </div>

          {/* Search Bar */}
          <div className="mt-10 rounded-2xl border border-slate-200 bg-white/80 backdrop-blur p-4 sm:p-6 shadow-sm">
            <form className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <input
                type="text"
                placeholder="Location (e.g., Downtown Toronto)"
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-300"
              />
              <select className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-300">
                <option>Property type</option>
                <option>Apartment</option>
                <option>Villa</option>
                <option>Studio</option>
              </select>
              <select className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-300">
                <option>Price</option>
                <option>Below 2M</option>
                <option>2M - 5M</option>
                <option>5M - 10M</option>
                <option>Above 10M</option>
              </select>
              <button type="button" className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-indigo-600 to-sky-500 px-6 py-3 text-white font-semibold shadow-lg shadow-sky-200 hover:from-indigo-500 hover:to-sky-500 transition-colors">
                Search now
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Featured Listings */}
      <section id="listings" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">Featured listings</h2>
            <p className="mt-2 text-slate-600">Curated to fit different needs and budgets.</p>
          </div>
          <a href="#" className="hidden sm:inline-flex text-sm font-semibold text-sky-700 hover:text-sky-900">View all →</a>
        </div>
        <div className="mt-8 grid gap-6 sm:gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProperties.map((p) => (
            <div key={p.id} className="rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm hover:shadow-md transition-shadow">
              <div className="aspect-[16/10] bg-slate-100">
                <img src={p.image} alt={p.title} className="h-full w-full object-cover" />
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-semibold text-slate-900">{p.title}</h3>
                  <div className="text-indigo-700 font-bold whitespace-nowrap">{p.price}</div>
                </div>
                <div className="mt-1 text-sm text-slate-600">{p.location}</div>
                <div className="mt-4 grid grid-cols-3 text-sm text-slate-700">
                  <div className="flex items-center gap-1"><span>🛏️</span><span>{p.beds}</span> beds</div>
                  <div className="flex items-center gap-1"><span>🛁</span><span>{p.baths}</span> baths</div>
                  <div className="flex items-center gap-1"><span>📐</span><span>{p.area}</span></div>
                </div>
                <div className="mt-5 flex items-center justify-between">
                  <button className="text-sm rounded-lg border border-slate-300 px-3 py-2 hover:bg-slate-50">Details</button>
                  <button className="text-sm rounded-lg bg-slate-900 text-white px-3 py-2 hover:bg-slate-800">Contact</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */
      }
      <section id="features" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">Everything you need for a confident move</h2>
          <p className="mt-3 text-slate-600">Smart search, accurate data, and real human support from real estate experts.</p>
        </div>
        <div className="mt-10 grid gap-6 sm:gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 font-bold">✅</div>
            <h3 className="mt-4 text-lg font-semibold text-slate-900">Verified listings</h3>
            <p className="mt-2 text-slate-600">We review properties and verify details so you buy or rent with confidence.</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-sky-600 font-bold">🔎</div>
            <h3 className="mt-4 text-lg font-semibold text-slate-900">Smart search</h3>
            <p className="mt-2 text-slate-600">Filter by location, type, and price with intelligent suggestions.</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 font-bold">📍</div>
            <h3 className="mt-4 text-lg font-semibold text-slate-900">Neighborhood insights</h3>
            <p className="mt-2 text-slate-600">Info about amenities, schools, and commute to make a better decision.</p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="bg-gradient-to-b from-white to-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">Stories from our clients</h2>
            <p className="mt-3 text-slate-600">Real experiences buying and renting with RealEase.</p>
          </div>
          <div className="mt-10 grid gap-6 sm:gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <blockquote className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-indigo-100 text-indigo-700 grid place-items-center font-semibold">AK</div>
                <div>
                  <div className="font-semibold text-slate-900">Ahmed</div>
                  <div className="text-sm text-slate-500">Home buyer</div>
                </div>
              </div>
              <p className="mt-4 text-slate-700">“Within a week I found the right home at a fair price. Excellent service.”</p>
            </blockquote>
            <blockquote className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-sky-100 text-sky-700 grid place-items-center font-semibold">YJ</div>
                <div>
                  <div className="font-semibold text-slate-900">Yasa</div>
                  <div className="text-sm text-slate-500">Landlord</div>
                </div>
              </div>
              <p className="mt-4 text-slate-700">“Listed my apartment easily and a serious tenant contacted me within two days.”</p>
            </blockquote>
            <blockquote className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-emerald-100 text-emerald-700 grid place-items-center font-semibold">MA</div>
                <div>
                  <div className="font-semibold text-slate-900">Mohamed</div>
                  <div className="text-sm text-slate-500">Real estate investor</div>
                </div>
              </div>
              <p className="mt-4 text-slate-700">“The platform made it easy to compare areas and yields. Great experience.”</p>
            </blockquote>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-slate-900 text-white text-sm font-semibold">R</span>
              <span className="text-slate-700 font-semibold">RealEase</span>
            </div>
            <div className="flex items-center gap-5 text-slate-600">
              <a href="#features" className="hover:text-slate-900">Why us</a>
              <a href="#listings" className="hover:text-slate-900">Listings</a>
              <a href="#" className="hover:text-slate-900">Privacy</a>
            </div>
          </div>
          <p className="mt-6 text-center text-sm text-slate-500">© {new Date().getFullYear()} RealEase. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
