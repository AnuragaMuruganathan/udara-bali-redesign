import Image from "next/image";
import Header, { bookingUrl } from "../components/Header";
import Reveal from "../components/Reveal";
import RetreatSelector from "../components/RetreatSelector";
import BookingPlanner from "../components/BookingPlanner";

const momenceUrl = "https://momence.com/l/qah4J6ob";
const reservationWhatsApp = "https://wa.me/6287877799970";
const diningWhatsApp = "https://wa.me/6287761490666";

type PictureProps = {
  src: string;
  alt: string;
  sizes: string;
  className: string;
  position?: string;
  priority?: boolean;
  reveal?: boolean;
};

function Picture({ src, alt, sizes, className, position, priority = false, reveal = true }: PictureProps) {
  return (
    <div className={`media ${className}`} data-reveal={reveal ? "" : undefined}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        style={{ objectPosition: position }}
      />
    </div>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content">
        <section id="home" className="frame hero" tabIndex={-1} aria-labelledby="hero-title">
          <h1 id="hero-title">Udara Bali</h1>
          <div className="hero-stage">
            <Picture
              src="/images/hero.webp"
              alt="Yoga practice inside Udara’s open-air oceanfront shala"
              sizes="(max-width: 760px) 100vw, 69vw"
              className="hero-image dome-frame"
              position="center 58%"
              priority
              reveal={false}
            />
            <div className="hero-intro">
              <div className="hero-message">
                <p className="hero-lead">Yoga & wellness by the ocean.</p>
                <p>Stay in Seseh, close to Canggu, with daily classes, nourishing meals and restorative spa experiences.</p>
              </div>
              <div className="hero-actions">
                <a className="button button-dark" href={bookingUrl} target="_blank" rel="noreferrer">Book your stay</a>
                <a className="text-link" href="#stay">Explore the resort</a>
              </div>
            </div>
          </div>
        </section>

        <Reveal id="stay" className="frame stay">
          <div className="stay-grid">
            <div className="section-copy stay-copy" data-reveal>
              <h2>Rooms & Javanese Joglos</h2>
              <p>Choose from 23 spacious rooms, including four traditional wooden Joglos with garden or ocean views.</p>
              <ul className="amenity-list">
                <li>Climate control</li>
                <li>Latex mattress & pillow menu</li>
                <li>Filtered water & traditional Jamu</li>
                <li>High-speed Wi-Fi</li>
                <li>Kimono & premium toiletries</li>
                <li>Tea & coffee in your room</li>
              </ul>
            </div>
            <Picture
              src="/images/room-main.webp"
              alt="Handcrafted timber interior of a Javanese Joglo at Udara Bali"
              sizes="(max-width: 760px) 100vw, 38vw"
              className="room-main dome-frame"
            />
            <div className="stay-side">
              <Picture
                src="/images/room-detail.webp"
                alt="Stone and carved timber details in an Udara room sitting area"
                sizes="(max-width: 760px) 100vw, 25vw"
                className="room-detail"
              />
              <div className="direct-booking" data-reveal>
                <h3>Book direct</h3>
                <p>Direct reservations include Udara’s best-rate privilege.</p>
                <p>Semi-outdoor bathroom, hot and cold shower, bath and pool towels.</p>
                <a className="text-link" href={bookingUrl} target="_blank" rel="noreferrer">Find your room</a>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal id="retreat" className="frame retreat">
          <div className="retreat-grid">
            <Picture
              src="/images/retreat.webp"
              alt="Warm timber retreat room with a king bed at Udara Bali"
              sizes="(max-width: 760px) 100vw, 47vw"
              className="retreat-image dome-frame"
            />
            <div className="retreat-content" data-reveal>
              <h2>Your retreat, all included</h2>
              <RetreatSelector />
            </div>
          </div>
        </Reveal>

        <Reveal id="yoga" className="frame yoga">
          <div className="yoga-grid">
            <div className="section-copy yoga-copy" data-reveal>
              <h2>Yoga with the ocean in view</h2>
              <p>Five distinctive shalas host more than ten daily classes, led by accredited local and international teachers.</p>
              <ul className="inline-list">
                <li>Vinyasa</li><li>Hatha</li><li>Aerial</li><li>Yin</li><li>Water yoga</li><li>Meditation</li>
              </ul>
              <a className="button button-dark" href={momenceUrl} target="_blank" rel="noreferrer">View class schedule</a>
            </div>
            <Picture
              src="/images/yoga-aerial.webp"
              alt="Aerial yoga class overlooking the ocean at Udara Bali"
              sizes="(max-width: 760px) 100vw, 48vw"
              className="yoga-main dome-frame"
            />
            <Picture
              src="/images/yoga-shala.webp"
              alt="Ornate timber ceiling inside an oceanfront Udara yoga shala"
              sizes="(max-width: 760px) 50vw, 19vw"
              className="yoga-shala"
            />
            <Picture
              src="/images/yoga-class.webp"
              alt="Yoga teacher demonstrating a backbend at Udara Bali"
              sizes="(max-width: 760px) 50vw, 19vw"
              className="yoga-class"
            />
          </div>
        </Reveal>

        <Reveal id="sound" className="frame sound">
          <div className="sound-grid">
            <div className="section-copy sound-copy" data-reveal>
              <h2>Inside the Quantum Sound Domes</h2>
              <p>Purpose-built domes create an immersive setting for daily sound journeys and private sessions.</p>
              <ul className="simple-list">
                <li>Artisan gongs & singing bowls</li>
                <li>Daily group ceremonies</li>
                <li>Breathwork, cacao & yin events</li>
              </ul>
              <a className="text-link" href={momenceUrl} target="_blank" rel="noreferrer">Explore sound sessions</a>
            </div>
            <Picture
              src="/images/sound-dome.webp"
              alt="Guests resting during a sound journey inside Udara’s golden Quantum Dome"
              sizes="(max-width: 760px) 100vw, 28vw"
              className="sound-portrait dome-frame"
              position="center 60%"
            />
            <div className="sound-side">
              <Picture
                src="/images/sound-gong.webp"
                alt="Gongs and singing bowls arranged in a circle inside a Quantum Sound Dome"
                sizes="(max-width: 760px) 100vw, 36vw"
                className="sound-wide"
              />
              <div className="sound-note" data-reveal>
                <p>Sound healing has been part of Udara since 2017, with instruments gathered from around the world.</p>
                <blockquote>“The Quantum Sound Dome is incredible.”<cite>Chris Liew, Udara guest</cite></blockquote>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal id="wellness" className="frame wellness">
          <div className="wellness-grid">
            <div className="wellness-heading" data-reveal>
              <h2>Water, heat & stillness</h2>
              <p>Move between warm water, cooling pools and quiet spaces carved into stone.</p>
            </div>
            <ul className="facility-list" data-reveal>
              <li>Watsu warm-water pool</li>
              <li>Finnish & infrared sauna</li>
              <li>Steam room & Jacuzzi</li>
              <li>Ice bath & cold plunge</li>
              <li>Meditation cave</li>
              <li>Garden relaxation area</li>
            </ul>
            <div className="wellness-facts" data-reveal>
              <p><strong>Day pass</strong>Weekdays IDR 300K<br />Weekends IDR 350K</p>
              <p><strong>Open daily</strong>8:00–22:00</p>
              <a className="text-link" href={reservationWhatsApp} target="_blank" rel="noreferrer">Ask about a day pass</a>
            </div>
            <Picture
              src="/images/spa-water.webp"
              alt="Warm-water Watsu therapy in Udara’s carved stone pool"
              sizes="(max-width: 760px) 100vw, 34vw"
              className="wellness-water dome-frame"
            />
            <Picture
              src="/images/spa-sauna.webp"
              alt="Natural stone sauna and cooling pool at Udara Bali"
              sizes="(max-width: 760px) 50vw, 24vw"
              className="wellness-sauna"
            />
            <Picture
              src="/images/hero-retreat.webp"
              alt="Guests enjoying Udara’s warm pool inside a natural stone grotto"
              sizes="(max-width: 760px) 50vw, 31vw"
              className="wellness-cave"
            />
          </div>
        </Reveal>

        <Reveal id="dining" className="frame dining">
          <div className="dining-grid">
            <div className="section-copy dining-copy" data-reveal>
              <h2>Organic Ocean</h2>
              <p>Fresh vegan, vegetarian and seafood dishes inspired by global kitchens and Bali’s local produce.</p>
              <ul className="simple-list">
                <li>Prepared fresh each day</li>
                <li>No additives or preservatives</li>
                <li>Dietary needs accommodated</li>
              </ul>
              <a className="button button-dark" href={diningWhatsApp} target="_blank" rel="noreferrer">Reserve a table</a>
            </div>
            <Picture
              src="/images/dining-room.webp"
              alt="Timber shelves and communal seating inside Organic Ocean restaurant"
              sizes="(max-width: 760px) 100vw, 40vw"
              className="dining-room dome-frame"
            />
            <div className="dining-side">
              <Picture
                src="/images/dining-smoothie.webp"
                alt="Colourful tropical smoothie bowl at Organic Ocean"
                sizes="(max-width: 760px) 100vw, 29vw"
                className="dining-smoothie"
              />
              <Picture
                src="/images/dining-food.webp"
                alt="Fresh garden salad served at Organic Ocean"
                sizes="(max-width: 760px) 100vw, 29vw"
                className="dining-food"
              />
            </div>
          </div>
        </Reveal>

        <Reveal id="events" className="frame events">
          <div className="events-grid">
            <div className="section-copy events-copy" data-reveal>
              <h2>Udara Sunday Festival</h2>
              <p>Yoga, breathwork, dance, sound healing and community every Sunday by the beach.</p>
              <ul className="festival-flow">
                <li>Morning yoga & breathwork</li>
                <li>Sunday dance & live music</li>
                <li>Sound healing journey</li>
                <li>Celebration of Life</li>
              </ul>
              <div className="ticket-prices">
                <p><strong>Regular</strong>From IDR 350K</p>
                <p><strong>Full package</strong>From IDR 800K, including brunch and spa access</p>
              </div>
              <a className="button button-dark" href={momenceUrl} target="_blank" rel="noreferrer">Get festival tickets</a>
            </div>
            <Picture
              src="/images/event.webp"
              alt="Guests celebrating together with a flower shower at Udara Sunday Festival"
              sizes="(max-width: 760px) 100vw, 42vw"
              className="event-main dome-frame"
            />
            <Picture
              src="/images/event-yoga.webp"
              alt="Sunday yoga class overlooking the ocean at Udara Bali"
              sizes="(max-width: 760px) 100vw, 22vw"
              className="event-side"
              position="center center"
            />
          </div>
        </Reveal>

        <Reveal id="visit" className="frame visit">
          <div className="visit-grid">
            <div className="visit-copy" data-reveal>
              <h2>Plan your Udara stay</h2>
              <address>
                <a href="https://www.google.com/maps/search/?api=1&query=Udara%20Bali%20Seseh" target="_blank" rel="noreferrer">Jl. Pura Kramat, Seseh 80351<br />Bali, Indonesia</a>
                <a href="mailto:info@udara-bali.com">info@udara-bali.com</a>
                <a href={reservationWhatsApp} target="_blank" rel="noreferrer">+62 878-7779-9970</a>
              </address>
              <p>Guests must be 14 or older. The resort has uneven pathways, stairs and no elevators.</p>
              <Picture
                src="/images/visit-garden.webp"
                alt="Private garden terrace with timber deck chairs and a glimpse of the ocean at Udara"
                sizes="(max-width: 760px) 100vw, 44vw"
                className="visit-photo"
                position="center 58%"
                reveal={false}
              />
            </div>
            <div className="planner-wrap" data-reveal>
              <BookingPlanner />
            </div>
          </div>
        </Reveal>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <a href="#home" className="footer-name">Udara Bali</a>
            <p>Yoga, detox and spa in Seseh.</p>
          </div>
          <nav className="footer-nav" aria-label="Footer navigation">
            <a href="#stay">Stay</a><a href="#retreat">Retreat</a><a href="#yoga">Yoga</a><a href="#sound">Sound</a>
            <a href="#wellness">Wellness</a><a href="#dining">Dining</a><a href="#events">Events</a><a href="#visit">Visit</a>
          </nav>
          <div className="footer-social">
            <a href="https://instagram.com/udarabali" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://facebook.com/udararesort/" target="_blank" rel="noreferrer">Facebook</a>
            <a href="https://www.youtube.com/@udarabaliyogadetoxandspa855" target="_blank" rel="noreferrer">YouTube</a>
          </div>
          <div className="footer-bottom">
            <p>© {new Date().getFullYear()} Udara Bali. All rights reserved.</p>
            <a href="#home">Back to top</a>
          </div>
        </div>
      </footer>
    </>
  );
}
