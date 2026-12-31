// Change the number and hotel details here
const WHATSAPP = '2349163603249'
const HOTEL = 'Global Village Hotel and Suites'

// Add photos to the "public" folder, then set e.g. photo: '/standard.jpg'
const rooms = [
  { name: 'Standard room', text: 'For one or two guests.', photo: '' },
  { name: 'Deluxe room', text: 'More space for a longer stay.', photo: '' },
  { name: 'Suite', text: 'A room with extra space to sit and relax.', photo: '' },
]

const wa = (message) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`

function Button({ message, children }) {
  return (
    <a href={wa(message)} target="_blank" rel="noreferrer"
      className="inline-block rounded-full bg-sun px-6 py-3 font-semibold text-indigo focus-visible:outline-4 focus-visible:outline-offset-2">
      {children}
    </a>
  )
}

export default function App() {
  return (
    <main className="text-indigo">
      <p className="bg-sun/30 px-5 py-2 text-center text-sm">Demo only. This is not the hotel’s official website.</p>

      <header className="bg-indigo px-5 py-16 text-white">
        <div className="mx-auto max-w-5xl">
          <h1 className="font-head text-4xl font-bold sm:text-6xl">{HOTEL}</h1>
          <p className="my-6 max-w-md text-lg">Rooms in Koroduma, One Man Village. Send your dates on WhatsApp to ask about a stay.</p>
          <Button message={`Hello, I want to book a room at ${HOTEL}. My dates are: `}>Book on WhatsApp</Button>
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-5 py-14">
        <h2 className="mb-6 font-head text-3xl font-bold">Rooms</h2>
        <div className="grid gap-8 sm:grid-cols-3">
          {rooms.map((room) => (
            <article key={room.name}>
              {room.photo
                ? <img src={room.photo} alt={room.name} className="aspect-4/3 w-full rounded-2xl object-cover" />
                : <div className="grid aspect-4/3 place-items-center rounded-2xl bg-mist text-sm">Room photo goes here</div>}
              <h3 className="mt-3 font-head text-xl font-bold">{room.name}</h3>
              <p className="mb-4">{room.text}</p>
              <Button message={`Hello, what is the price of the ${room.name}?`}>Ask for price</Button>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-mist px-5 py-14">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-3 font-head text-3xl font-bold">Find us</h2>
          <p className="mb-6 max-w-md">Abuja-Keffi Road, behind the NNPC service station, Koroduma (One Man Village), Nasarawa State.</p>
          <a className="font-semibold underline" target="_blank" rel="noreferrer"
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(HOTEL + ' Koroduma')}`}>
            Open in Google Maps
          </a>
        </div>
      </section>
    </main>
  )
}
