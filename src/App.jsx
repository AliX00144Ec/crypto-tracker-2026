import { useState, useEffect } from 'react'
import axios from 'axios'

function App() {
  const [coins, setCoins] = useState([])

  useEffect(() => {
    axios.get('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false')
      .then(res => {
        setCoins(res.data)
      })
      .catch(error => console.log(error))
  }, [])

  return (
    <div style={{ 
      backgroundColor: '#0f172a', 
      color: '#f8fafc', 
      minHeight: '100vh', 
      padding: '40px 20px', 
      fontFamily: 'system-ui, sans-serif' 
    }}>
      <h1 style={{ 
        textAlign: 'center', 
        fontSize: '2.5rem', 
        marginBottom: '30px',
        background: 'linear-gradient(to right, #f3ba2f, #f0b90b)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent'
      }}>
        Crypto Tracker 🚀
      </h1>

      <div style={{ 
        maxWidth: '500px', 
        margin: '0 auto', 
        backgroundColor: '#1e293b', 
        borderRadius: '16px', 
        padding: '10px',
        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.3)'
      }}>
        {coins.map(coin => (
          <div key={coin.id} style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            padding: '15px', 
            borderBottom: '1px solid #334155' 
          }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <img src={coin.image} alt={coin.name} style={{ width: '32px', height: '32px', marginRight: '12px' }} />
              <div>
                <div style={{ fontWeight: 'bold' }}>{coin.name}</div>
                <div style={{ fontSize: '0.8rem', color: '#94a3b8', textTransform: 'uppercase' }}>{coin.symbol}</div>
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontWeight: 'bold', color: '#10b981' }}>${coin.current_price?.toLocaleString()}</div>
              <div style={{ 
                fontSize: '0.8rem', 
                color: coin.price_change_percentage_24h > 0 ? '#10b981' : '#ef4444' 
              }}>
                {coin.price_change_percentage_24h?.toFixed(2)}%
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
