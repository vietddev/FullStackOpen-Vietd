import { useState, useEffect } from 'react'
import axios from 'axios'

const App = () => {
  const [filter, setFilter] = useState('')
  const [countries, setCountries] = useState([])
  const [selectedCountry, setSelectedCountry] = useState(null)
  const [weather, setWeather] = useState(null)
  const apiKey = import.meta.env.VITE_API_KEY

  useEffect(() => {
    axios
      .get('https://studies.cs.helsinki.fi/restcountries/api/all')
      .then(response => setCountries(response.data))
  }, [])

  const handleFilterChange = (event) => {
    setFilter(event.target.value)
    setSelectedCountry(null)
  }

  const countriesToShow = filter.trim() === ''
    ? []
    : countries.filter(c =>
        c.name.common.toLowerCase().includes(filter.toLowerCase())
      )

  const countryToShow = selectedCountry || (
    countriesToShow.length === 1 ? countriesToShow[0] : null
  )
  const currentWeather = weather?.countryCode === countryToShow?.cca2
    ? weather.data
    : null

  useEffect(() => {
    const coords = countryToShow?.capitalInfo?.latlng
    if (!coords) {
      return
    }
    if (!apiKey) {
      console.error('Missing VITE_API_KEY in .env.local')
      return
    }

    const [lat, lon] = coords
    axios
      .get('https://api.openweathermap.org/data/2.5/weather', {
        params: { lat, lon, appid: apiKey, units: 'metric' }
      })
      .then(response => setWeather({
        countryCode: countryToShow.cca2,
        data: response.data
      }))
      .catch(error => {
        console.error('Could not fetch weather:', error)
      })
  }, [countryToShow, apiKey])

  return (
    <div>
      find countries <input value={filter} onChange={handleFilterChange}/>

    {countryToShow
      ? <div>
          <h1>{countryToShow.name.common}</h1>
          <p>Capital: {countryToShow.capital?.join(', ')}</p>
          <p>Area: {countryToShow.area}</p>
          <h2>Languages</h2>
          <ul>
            {Object.values(countryToShow.languages || {}).map(language =>
              <li key={language}>{language}</li>
            )}
          </ul>
          {countryToShow.flags?.png &&
            <img src={countryToShow.flags.png} />
          }
          <h3>Weather in {countryToShow.capital?.join(', ')}</h3>
          {currentWeather && <>
            <p>Temperature {currentWeather.main.temp} °C</p>
            <img
              src={`https://openweathermap.org/img/wn/${currentWeather.weather[0].icon}@2x.png`}
              alt={currentWeather.weather[0].description}
            />
            <p>Wind {currentWeather.wind.speed} m/s</p>
          </>}
        </div>
      : countriesToShow.length > 10
          ? <p>Too many matches, please specify</p>
          : countriesToShow.map(country =>
            <p key={country.name.common}>
              {country.name.common}{' '}
              <button
                type="button"
                onClick={() => setSelectedCountry(country)}
              >
                Show
              </button>
            </p>
            )
      }
    </div>
  )

}

export default App