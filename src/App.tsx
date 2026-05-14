import { useState } from 'react'
import './App.css'

interface EventItem {
  id: number;
  title: string;
  category: string;
  date: string;
  location: string;
  image: string;
}

function App() {
  const [page, setPage] = useState('home')
  const [user, setUser] = useState<string | null>(null)
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  
  const [bookingData, setBookingData] = useState({
    time: '',
    groupSize: '1'
  })

  const [events] = useState<EventItem[]>([
    { id: 1, title: "Techno Party", category: "Вечеринки", date: "20 мая", location: "Suzy Q", image: "https://banks.kg/storage/froala-images/0QUi8MnAwqcQ0lAU3KUg9tdnJkQYzXOzErVFklsz.jpg" },
    { id: 2, title: "React Meetup", category: "IT", date: "22 мая", location: "Ololo", image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=500" },
    { id: 3, title: "Горы и Йога", category: "Спорт", date: "24 мая", location: "Ала-Арча", image: "https://avatars.mds.yandex.net/get-altay/7723428/2a000001835a1766581882f522f6bd99ba70/L_height" },
    { id: 4, title: "Детский Фестиваль", category: "Детям", date: "1 июня", location: "Дубовый парк", image: "https://www.advantour.com/img/kyrgyzstan/bishkek/oak-park/oak-park2.jpg" },
    { id: 5, title: "Выставка Живописи", category: "Культура", date: "15 мая", location: "Музей Гапара Айтиева", image: "https://www.nomadsland.travel/sites/default/files/styles/gallery_zoom/public/2022-05/museum_art_2.png?itok=6wzp_jDw" },
    { id: 6, title: "Вечер Джаза", category: "Вечеринки", date: "18 мая", location: "DVOR bar", image: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?q=80&w=500" },
  ]);

  const categories = ['Все', 'Вечеринки', 'IT', 'Спорт', 'Культура', 'Детям'];

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase());
    const isCategoryMode = categories.includes(searchTerm) && searchTerm !== 'Все';
    
    if (isCategoryMode) return event.category === searchTerm;
    return matchesSearch;
  });

  const handleLogin = () => {
    setUser('Gaukhar');
    setPage('home');
  };

  return (
    <div className="layout">
      <header className="navbar">
        <h1 className="logo" onClick={() => { setPage('home'); setSearchTerm(''); }}>Bishkek Go</h1>
        <div className="menu">
          {page === 'home' && (
            user ? <span className="user-name">Привет, {user}!</span> : 
            <button className="login-btn" onClick={() => setPage('login')}>Войти</button>
          )}
        </div>
      </header>

      <main>
        {page === 'home' && (
          <>
            <section className="featured-section">
              <div className="featured-header">
                <span className="featured-label">Сегодня в Бишкеке</span>
                <h2>Большой Open Air на Панораме</h2>
                <p>Музыка, фуд-корт и лучший вид на город.</p>
              </div>
              <div className="featured-banner">
                <img src="https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?q=80&w=1000" className="featured-img-clean" alt="Promo" />
              </div>
            </section>

            {}
            <section className="search-section">
              <input 
                type="text" 
                placeholder="Поиск мероприятий..." 
                className="search-input" 
                value={categories.includes(searchTerm) ? '' : searchTerm} 
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </section>

            <section className="categories-bar">
              {categories.map(cat => (
                <button 
                  key={cat} 
                  className={`cat-tag ${searchTerm === cat || (cat === 'Все' && searchTerm === '') ? 'active' : ''}`} 
                  onClick={() => setSearchTerm(cat === 'Все' ? '' : cat)}
                >
                  {cat}
                </button>
              ))}
            </section>

            <section className="events-grid">
              {filteredEvents.map((event) => (
                <div key={event.id} className="event-card">
                  {}
                  <div className="card-img-wrapper">
                    <img src={event.image} className="card-img" alt={event.title} />
                  </div>
                  <div className="card-info">
                    <span className="category">{event.category}</span>
                    <h3>{event.title}</h3>
                    <p>{event.date} • {event.location}</p>
                    <button className="btn-join" onClick={() => { setSelectedEvent(event); setPage('booking'); }}>Пойду вместе</button>
                  </div>
                </div>
              ))}
            </section>
          </>
        )}

        {page === 'booking' && selectedEvent && (
          <section className="booking-page">
            <div className="booking-container">
              <h2>Бронирование: {selectedEvent.title}</h2>
              <div className="booking-step">
                <p className="step-title">Выберите время</p>
                <div className="time-grid">
                  {["18:00", "19:00", "20:00", "21:00"].map(slot => (
                    <button 
                      key={slot} 
                      className={`time-chip ${bookingData.time === slot ? 'selected' : ''}`}
                      onClick={() => setBookingData({...bookingData, time: slot})}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
              <div className="booking-step">
                <p className="step-title">Сколько вас будет?</p>
                <div className="group-selector">
                  {[1, 2, 3, 4, '5+'].map(num => (
                    <button 
                      key={num} 
                      className={`group-chip ${bookingData.groupSize === String(num) ? 'selected' : ''}`}
                      onClick={() => setBookingData({...bookingData, groupSize: String(num)})}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>
              <button className="btn-confirm" onClick={() => { alert('Забронировано!'); setPage('home'); }}>Подтвердить</button>
              <button className="btn-cancel" onClick={() => setPage('home')}>Назад</button>
            </div>
          </section>
        )}

        {page === 'login' && (
          <section className="login-page">
            <div className="booking-container">
              <h2>Вход в профиль</h2>
              <div className="booking-step">
                <input type="email" placeholder="Email" className="form-input" />
                <input type="password" placeholder="Пароль" className="form-input" />
              </div>
              <button className="btn-confirm" onClick={handleLogin}>Войти</button>
              <button className="btn-cancel" onClick={() => setPage('home')}>Назад</button>
            </div>
          </section>
        )}
      </main>
    </div>
  )
}

export default App