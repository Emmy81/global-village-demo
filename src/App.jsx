import { useState } from 'react'

// Change hotel details here
const WHATSAPP = '2349163603249' // demo number
const PHONE = '+2349163603249'
const HOTEL = 'Global Village Hotel and Suites'
const FACEBOOK = 'https://www.facebook.com/gvskoroduma/'

// Put approved photos in the "public" folder, then write the path, e.g. '/lobby.jpg'
const PHOTOS = { lobby: '', standard: '', deluxe: '', diplomatic: '', village: '', food: '', hall: '' }

const rooms = [
  ['Standard Room', 'standard', 'md:col-span-2'],
  ['Deluxe Room', 'deluxe', ''],
  ['Diplomatic Suite', 'diplomatic', ''],
  ['Global Village Suite', 'village', 'md:col-span-2'],
]
const facilities = ['Restaurant', 'Bar and lounge', 'Event hall', 'Laundry', 'Wi-Fi', 'Parking']
const faqs = [
  ['How do I book?', 'Send your dates on WhatsApp. Your room is reserved only after the hotel confirms.'],
  ['How much is a room?', 'Ask on WhatsApp for current prices.'],
  ['How do I pay?', 'The hotel will tell you the approved ways to pay when it confirms.'],
  ['What time is check-in and check-out?', 'Please ask the hotel. Times will be added once confirmed.'],
]

const wa = (text) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`
const pill = 'inline-block rounded-full bg-black px-8 py-3 text-center text-sm font-medium text-white'
const title = 'text-3xl uppercase md:text-5xl'
const wrap = 'mx-auto max-w-6xl px-5 py-12 md:py-20'
const out = { target: '_blank', rel: 'noreferrer' }

function Photo({ id, label, className }) {
  return PHOTOS[id]
    ? <img src={PHOTOS[id]} alt={label} className={`w-full object-cover ${className}`} />
    : <div className={`grid w-full place-items-center bg-stone p-4 text-sm text-neutral-600 ${className}`}>{label} photo</div>
}

function Booking() {
  const [f, setF] = useState({ from: '', to: '', guests: 1, room: rooms[0][0] })
  const set = (key) => (e) => setF({ ...f, [key]: e.target.value })
  const field = 'mt-1 block w-full border-b border-neutral-300 bg-white py-2 text-base'
  const send = (e) => {
    e.preventDefault()
    window.open(wa(`Hello, I would like a ${f.room} at ${HOTEL}. Check-in: ${f.from}. Check-out: ${f.to}. Guests: ${f.guests}. Please send the price and availability.`), '_blank')
  }
  return (
    <form onSubmit={send} className="mt-8 grid gap-5 text-sm md:grid-cols-5 md:items-end">
      <label>Check-in<input required type="date" className={field} value={f.from} onChange={set('from')} /></label>
      <label>Check-out<input required type="date" min={f.from} className={field} value={f.to} onChange={set('to')} /></label>
      <label>Guests<input required type="number" min="1" className={field} value={f.guests} onChange={set('guests')} /></label>
      <label>Room<select className={field} value={f.room} onChange={set('room')}>{rooms.map(([name]) => <option key={name}>{name}</option>)}</select></label>
      <button className={pill}>Ask on WhatsApp</button>
    </form>
  )
}

export default function App() {
  return (
    <main className="bg-white text-black">
      <p className="bg-stone px-5 py-2 text-center text-xs">Demo only. This is not the hotel’s official website.</p>

      <nav className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-2 border-b border-stone bg-white px-5 py-4 text-sm">
        <a href="#top" className="font-medium">Global Village</a>
        <div className="flex gap-5">
          {['Rooms', 'Dining', 'Events', 'Booking'].map((n) => <a key={n} href={`#${n.toLowerCase()}`}>{n}</a>)}
        </div>
      </nav>

      <header id="top" className="mx-auto max-w-6xl px-5 py-10 md:py-16">
        <h1 className="text-[11vw] uppercase leading-none md:text-7xl lg:text-8xl">
          <span className="block">Welcome to</span>
          <span className="block pl-[8vw] md:pl-32">Global Village</span>
        </h1>
        <div className="mt-6 flex flex-col gap-5 md:flex-row md:items-center md:justify-center md:gap-10">
          <p className="max-w-sm text-sm">{HOTEL}, Koroduma. Rooms, food and event space along the Abuja–Keffi Road.</p>
          <a href="#booking" className={pill}>Book now</a>
        </div>
      </header>
      <Photo id="lobby" label="Hotel front or lobby" className="h-64 md:h-[32rem]" />

      <section id="rooms" className={wrap}>
        <h2 className={`${title} mb-8`}>Our rooms</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {rooms.map(([name, id, span]) => (
            <a key={id} href={wa(`Hello, what is the price of the ${name}?`)} {...out} className={span}>
              <Photo id={id} label={name} className="h-64 md:h-80" />
              <span className="mt-2 flex justify-between gap-3"><span>{name}</span><span className="text-sm">Ask for price ↗</span></span>
            </a>
          ))}
        </div>
      </section>

      <section id="dining" className="mx-auto grid max-w-6xl px-5 md:grid-cols-2">
        <div className="flex flex-col items-start justify-between gap-8 bg-stone p-6 md:p-10">
          <div>
            <h2 className={title}>Food and drinks</h2>
            <p className="mt-4 text-sm">Restaurant, bar and lounge at the hotel.</p>
          </div>
          <a href={wa('Hello, please send me your food menu.')} {...out} className={pill}>Ask for menu</a>
        </div>
        <Photo id="food" label="Food" className="h-72 md:h-full" />
      </section>

      <section id="events" className={wrap}>
        <div className="relative">
          <Photo id="hall" label="Event hall" className="h-72 md:h-96" />
          <h2 className={`${title} absolute left-5 top-5`}>Events and<br />conferences</h2>
          <a href={wa('Hello, I would like to ask about your event hall.')} {...out} className={`${pill} absolute bottom-5 left-5`}>Ask about the hall</a>
        </div>
        <h2 className={`${title} mb-6 mt-16`}>Facilities</h2>
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {facilities.map((x) => <li key={x} className="bg-stone p-5 text-sm">{x}</li>)}
        </ul>
      </section>

      <section id="booking" className="mx-auto max-w-6xl scroll-mt-20 px-5">
        <h2 className={title}>Booking</h2>
        <Booking />
      </section>

      <section className={wrap}>
        <h2 className={`${title} mb-6`}>Questions</h2>
        {faqs.map(([q, a]) => (
          <details key={q} className="border-b border-stone py-4">
            <summary className="cursor-pointer">{q}</summary>
            <p className="mt-2 text-sm text-neutral-600">{a}</p>
          </details>
        ))}
      </section>

      <footer className="bg-black px-5 py-12 text-sm text-white">
        <div className="mx-auto max-w-6xl space-y-4">
          <p className="text-2xl uppercase">{HOTEL}</p>
          <p>12 km Abuja–Keffi Road, behind NNPC service station, Koroduma (One Man Village), Nasarawa State.</p>
          <div className="flex flex-wrap gap-6 underline">
            <a href={`tel:${PHONE}`}>Call</a>
            <a href={wa('Hello, I have a question.')} {...out}>WhatsApp</a>
            <a href={FACEBOOK} {...out}>Facebook</a>
            <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(HOTEL + ' Koroduma')}`} {...out}>Directions</a>
          </div>
        </div>
      </footer>
    </main>
  )
}
