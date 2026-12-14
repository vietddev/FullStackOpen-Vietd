import { useState, useEffect } from 'react'
import personService from './services/phone'
import Numbers from './components/Numbers'
import Notification from './components/Notification'
import Filter from './components/Filter'
import AddANew from './components/AddANew'

const App = () => {

  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [filter, setFilter] = useState('')
  const [message, setMessage] = useState(null)
  const [type, setType] = useState('notif')

  useEffect(() => {
    personService
      .getAll()
      .then((initialPersons) => {
        setPersons(initialPersons)
      })
  }, [])
  console.log('render', persons.length, 'persons')

  const addPerson = (event) => {
    event.preventDefault()
    const personObject = {
      name: newName,
      number: newNumber,
      id: Math.max(0, ...persons.map(person => Number(person.id) || 0)) + 1
    }

    if (persons.some((person) => person.name === newName)) {
      const existingPerson = persons.find(person => person.name === newName)

      if (!window.confirm(`${newName} is already added to phonebook, replace the old number with a new one?`)) {
        return
      }

      const changedPerson = {...existingPerson, number: newNumber}

      personService
        .update(existingPerson.id, changedPerson)
        .then(returnedPersons => {
          setPersons(currentPersons => currentPersons.map(person => person.id === existingPerson.id ? returnedPersons : person))
          setNewName('')
          setNewNumber('')
        })
        .catch(error => {
          setType('error')
          setMessage(`Failed to update ${changedPerson.name}'s number`)
          setTimeout(() => {setMessage(null)}, 5000)
        })
        setType('notif')
        setMessage(`${changedPerson.name}'s number has been updated`)
        setTimeout(() => {setMessage(null)}, 5000)

        return
    } else if (persons.some((person) => person.number === newNumber)) {
      setType('error')
      setMessage(`${newNumber} is already added to phonebook`)
      setTimeout(() => {setMessage(null)}, 5000)
      return
    }

    personService
      .create(personObject)
      .then((returnedPersons) => {
        setPersons(persons.concat(returnedPersons))
        setNewName('')
        setNewNumber('')
      })
      .catch(error => {
        setType('error')
        setMessage(`Failed to add ${personObject.name}`)
        setTimeout(() => {setMessage(null)}, 5000)
      })
    setType('notif')
    setMessage(`Added ${personObject.name}`)
    setTimeout(() => setMessage(null), 5000)
  }
  
  const handleNameChange = (event) => {
    setNewName(event.target.value)
  }

  const handleNumberChange = (event) => {
    setNewNumber(event.target.value)
  }

  const handleFilterChange = (event) => {
    setFilter(event.target.value)
  }

  const namesToShow = persons.filter((person) => person.name.toLowerCase().includes(filter.toLowerCase()))

  return (
    <div>
      <Notification message={message} type={type}/>
      <h2>Phonebook</h2>
      <Filter 
      value={filter} 
      onChange={handleFilterChange} 
      />

      <AddANew 
        addPerson={addPerson} 
        newName={newName} 
        handleNameChange={handleNameChange} 
        newNumber={newNumber} 
        handleNumberChange={handleNumberChange}
      />

      <Numbers 
      namesToShow={namesToShow}
      setPersons={setPersons}
      setMessage={setMessage}
      setType={setType}
      />
    </div>
  )
}

export default App