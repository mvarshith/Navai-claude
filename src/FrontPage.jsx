import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import HomeNavBar from './HomeNavBar'
import ChatBot from './Chatbot/Chatbot'
import sendToSales from './sendToSales'
import { PHONE, CITY } from './contact'
import packaging from './assets/packaging.jpg'
import industries from './india_industry_images.json'
import products from './CLothing_scarped_Data(1).json'


// Same image links as your JSON, loaded at a smaller size
const resize = (url, width) => url.replace('w=3000', `w=${width}`)
const industryImage = (name, width = 500) =>
  resize(industries.find((item) => item.Image_name === name).image_url, width)

const categories = [
  { label: 'Textiles & Apparel', name: 'Textiles & Apparel' },
  { label: 'Packaging', name: 'Paper & Packaging', image: packaging },
  { label: 'Electronics', name: 'Electronics & Semiconductor Manufacturing' },
  { label: 'Steel', name: 'Steel Manufacturing' },
  { label: 'Furniture & Wood', name: 'Furniture & Wood Manufacturing' },
  { label: 'Auto Components', name: 'Automobile & Auto Components' },
]

const popular = ['PROD-0001', 'PROD-0030', 'PROD-0038', 'PROD-0015']
  .map((id) => products.find((item) => item.product_id === id))

const reasons = ['Direct from Manufacturers', 'Best Price Guarantee', 'Dedicated Support', 'Only Verified Suppliers']

const services = [
  { title: 'Sourcing', text: 'We find manufacturers that match your product, quantity and budget.' },
  { title: 'FTA Utilization', text: 'Guidance on using Free Trade Agreements where your goods qualify.' },
  { title: 'Finance', text: 'Finance assistance for your sourcing orders.' },
]

const steps = ['Search your product', 'Share quantity and budget', 'Our team contacts you', 'Place your order']

function Heading() {
  const [tamil, setTamil] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setInterval(() => setTamil((value) => !value), 2000)
    return () => clearInterval(timer)
  }, [])

  return (
    <h1 className='max-w-4xl text-3xl md:text-5xl font-extrabold leading-snug'>
      India's <span className='text-emerald-700'>{tamil ? 'நம்பகமான' : 'Smart'}</span> B2B Sourcing Marketplace
    </h1>
  )
}

function Subscribe() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    setStatus('Sending...')
    try {
      await sendToSales({ subject: 'New Navai subscriber', email })
      setEmail('')
      setStatus('Thank you for subscribing.')
    } catch {
      setStatus('Could not subscribe. Please try again.')
    }
  }

  return (
    <section className='mx-[6%] mb-10 rounded-2xl bg-emerald-50 p-7 flex flex-wrap items-center justify-between gap-4'>
      <h2 className='text-xl font-extrabold'>Stay Updated</h2>
      <form onSubmit={handleSubmit} className='flex flex-wrap gap-2'>
        <input type='email' required value={email} onChange={(event) => setEmail(event.target.value)}
          aria-label='Email address' placeholder='Enter your email'
          className='w-64 rounded-lg border border-emerald-200 bg-white px-3 py-2' />
        <button className='cursor-pointer rounded-lg bg-emerald-700 px-5 py-2 font-semibold text-white'>Subscribe</button>
      </form>
      <p role='status' className='w-full text-sm'>{status}</p>
    </section>
  )
}

function FrontPage() {
  return (
    <div className='min-h-screen w-full bg-white text-slate-800 text-left'>
      <HomeNavBar />

      <section className='bg-cover bg-center' style={{ backgroundImage: `url(${industryImage('Marine & Shipbuilding', 1600)})` }}>
        <div className='bg-emerald-50/75 px-4 py-12 flex flex-col items-center gap-5 text-center'>
          <Heading />
          <p className='text-slate-600'>Tell us the product. Our sourcing team will get you a quote.</p>
          <ChatBot />
        </div>
      </section>

      <section id='categories' className='px-[6%] py-12 text-center'>
        <h2 className='mb-6 text-3xl font-bold'>Browse by Category</h2>
        <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4'>
          {categories.map(({ label, name, image }) => (
            <div key={name}>
              <img src={image || industryImage(name)} alt={label} className='aspect-square w-full rounded-2xl object-cover bg-emerald-50' />
              <p className='mt-2 text-sm font-semibold'>{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section id='products' className='px-[6%] pb-12 text-center'>
        <h2 className='mb-6 text-3xl font-bold'>Popular Products</h2>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left'>
          {popular.map((item) => (
            <div key={item.product_id} className='rounded-2xl border border-emerald-100 p-3'>
              <img src={item.image_url} alt={item.product_name} className='h-44 w-full rounded-xl object-cover bg-emerald-50' />
              <p className='mt-3 font-semibold'>{item.product_name}</p>
              <p className='text-sm text-slate-600'>
                Sample · MOQ {item['MOQ (Minimum Order Quantity)']} · {item['Price per product']}/pc
              </p>
            </div>
          ))}
        </div>
        <Link to='/products' className='mt-7 inline-block rounded-xl border border-emerald-700 px-6 py-3 font-semibold text-emerald-800'>
          View All Products →
        </Link>
      </section>

      <section className='bg-emerald-50 px-[6%] py-11 text-center'>
        <h2 className='mb-6 text-3xl font-bold'>Why Choose Navai?</h2>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-semibold'>
          {reasons.map((reason) => (
            <div key={reason} className='rounded-2xl bg-white p-6'>{reason}</div>
          ))}
        </div>
      </section>

      <section id='services' className='px-[6%] py-12 text-center'>
        <h2 className='mb-6 text-3xl font-bold'>Our Services</h2>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-4 text-left'>
          {services.map((service) => (
            <div key={service.title} className='rounded-2xl border border-emerald-100 p-6'>
              <h3 className='mb-2 text-lg font-bold'>{service.title}</h3>
              <p>{service.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id='how' className='px-[6%] pb-12 text-center'>
        <h2 className='mb-6 text-3xl font-bold'>How It Works</h2>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-semibold'>
          {steps.map((step, index) => (
            <div key={step}>
              <span className='mx-auto mb-2 flex h-11 w-11 items-center justify-center rounded-full bg-emerald-100 text-emerald-800'>{index + 1}</span>
              {step}
            </div>
          ))}
        </div>
      </section>

      <Subscribe />

      <footer className='bg-emerald-50 px-[6%] py-8 flex flex-wrap justify-between gap-6 text-sm'>
        <div><b className='text-xl text-emerald-800'>NAVAI</b><br />Source Smart. Grow Global.</div>
        {(PHONE || CITY) && <div>{PHONE}<br />{CITY}</div>}
        <div>© 2026 Navai</div>
      </footer>
    </div>
  )
}

export default FrontPage
