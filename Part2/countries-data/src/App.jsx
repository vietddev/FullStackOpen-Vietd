import { useState, useEffect } from 'react'
import axios from 'axios'

const App = () => {
  const [filter, setFilter] = useState('')
  const [countries, setCountries] = useState([])

  useEffect(() => {
    axios
      .get('https://studies.cs.helsinki.fi/restcountries/api/all')
      .then(response => setCountries(response.data))
  }, [])

  const handleFilterChange = (event) => {
    setFilter(event.target.value)
  }

  const countriesToShow = filter.trim() === ''
    ? []
    : countries.filter(c =>
        c.name.common.toLowerCase().includes(filter.toLowerCase())
      )

  return (
    <div>
      find countries <input value={filter} onChange={handleFilterChange}/>

      {countriesToShow.length === 1
        ? (() => {
            const country = countriesToShow[0]

            return (
              <div>
                <h1>{country.name.common}</h1>
                <p>Capital: {country.capital?.join(', ')}</p>
                <p>Area: {country.area}</p>
                <h2>Languages</h2>
                <ul>
                  {Object.values(country.languages || {}).map(language =>
                    <li key={language}>{language}</li>
                  )}
                </ul>
                {country.flags?.png &&
                  <img
                    src={country.flags.png}
                  />
                }
              </div>
            )
          })()
        : countriesToShow.length > 10
          ? <p>Too many matches, please specify</p>
          : countriesToShow.map(country =>
              <p key={country.name.common}>{country.name.common}</p>
            )
      }
    </div>
  )

}

export default App