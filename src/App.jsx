import { useState, useEffect } from 'react'
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import './App.css'

const API_KEY = "a49a66a410ac58b4e36036dba98d7020"; //api key
const BASE_URL = "https://api.openweathermap.org/data/2.5";

function App() {
  const [city, setCity] = useState(""); 
  const [weather, setWeather] = useState(null); 
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchWeather = async (cityName) => {
    if (!cityName) return;
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `${BASE_URL}/weather?q=${encodeURIComponent(cityName)}&appid=${API_KEY}&units=metric`
      );

      if (!response.ok) {
        throw new Error("Invalid City Name");
      }

      const data = await response.json();
      setWeather(data);    
      setError(null);      
    } catch (err) {
      setError(err.message || "Something went wrong");
      setWeather(null);   
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = city.trim();
    if (trimmed) {
      fetchWeather(trimmed);
    }
  };

  const effect = {
    background: 'rgba(186, 171, 171, 0.2)',
    borderRadius: '10px',
    padding: '10px 15px',
    margin: '8px 0',
  };

  return (
    <>
      <Box
        sx={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          minHeight: '100vh',
          backgroundColor: '#000000', // Black background color
        }}
      >
        <Paper
          elevation={3}
          sx={{ background: 'linear-gradient(to bottom, #6ca03dff, #e2113eff)', color: '#FFFFFF', padding: 4, textAlign: 'center', width: 500, borderRadius: 3,
          }}
        >
          <form onSubmit={handleSearch}>
            <h1>WEATHER APP</h1>

            <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', mb: 2 }}>
              <input
                type="text"
                value={city}
                onChange={(e) => {
                  setCity(e.target.value);
                }}
                placeholder="Enter City Name"
                style={{padding: '12px', border: 'none', width: '100%', borderRadius: '5px', fontSize: '1rem', marginBottom: '10px',
                }}
              />
              <button
                type="submit"
                style={{padding: '12px 20px', border: '1px solid rgba(251, 252, 252, 1)', width: '100px', backgroundColor: '#00ece8ff', color: 'rgba(48, 50, 52, 1)', cursor: 'pointer', fontWeight: 'bold', borderRadius: '5px', fontSize: '1rem',
                }}
              >
                Search
              </button>
            </Box>
          </form>

          {/* error */}
          {error && <p style={{ color: "salmon", marginTop: 8 }}>{error}</p>}

          {/* Loading  */}
          {loading && <p>Loading...</p>}

          {weather && (
            <>
              <Box>
                <h2>
                  {weather.name}, {weather.sys.country}
                </h2>
              </Box>

              <Box sx={effect}>
                <h1 style={{ fontSize: '4rem', margin: '20px 0' }}>
                  {Math.round(weather.main.temp)}°C
                </h1>
                <h3>{weather.weather[0].main}</h3>
               
              </Box>

              <Box sx={{ display: 'flex', justifyContent: 'space-around' }}>
                <p>Humidity: {weather.main.humidity}%</p>
                
                <p>Wind Speed: {weather.wind.speed} km/h</p>
                <p>Pressure: {weather.main.pressure} hPa</p>
              </Box>
            </>
          )}
        </Paper>
      </Box>
    </>
  );
}

export default App;