import { useEffect, useState, useRef } from 'react'
import './App.css'
import Navbar from './components/Navbar'

function App() {
  const [cards, setCards] = useState([]);
  const hasFetched = useRef(false);

  const fetchData = async () => {
    const apiKey = import.meta.env.VITE_UNSPLASH_ACCESS_KEY; // Access the environment variable
    let response = await fetch(`https://api.unsplash.com/photos/random?count=30&client_id=${apiKey}`);
    let data = await response.json();
    setCards(data);
  }

  useEffect(() => {
    if (hasFetched.current) return; // Prevent multiple fetches
    hasFetched.current = true; // Mark as fetched

    fetchData();
  }, []);

  return (
    <>
      <Navbar />
      <div className="container">
        {cards.map((card) => {
          return (
            <a href={card.urls.raw} target="_blank" rel="noreferrer" className="card-link" key={card.id}>
              <div className="card">
                <img src={card.urls.thumb} alt={card.alt_description} />
                <h3>{card.alt_description}</h3>
                <p>By User :- {card.user.name} </p>
              </div>
            </a>
          )
        }
        )}
      </div>
    </>
  )
}

export default App
