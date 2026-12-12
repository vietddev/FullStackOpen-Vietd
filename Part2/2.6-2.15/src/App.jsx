import { useState, useEffect } from 'react'
import personService from './services/phone'

const App = () => {

  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [filter, setFilter] = useState('')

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
      id: persons.length + 1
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
          console.log(error)
        })

        return
    } else if (persons.some((person) => person.number == newNumber)) {
      alert(`${newNumber} is already added to phonebook`)
      return
    }

    personService
      .create(personObject)
      .then((returnedPersons) => {
        setPersons(persons.concat(returnedPersons))
        setNewName('')
        setNewNumber('')
      })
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
      persons={persons}
      setPersons={setPersons}
      />
    </div>
  )
}

const Filter = ({value, onChange}) => {
  return (
    <div>
      filter shown with <input value={value} onChange={onChange} />
    </div>
  )
}

const AddANew = ({
    addPerson,
    newName,
    handleNameChange,
    newNumber,
    handleNumberChange
  }) => {
  return (
    <div>
      <h2>add a new</h2>
      <form onSubmit={addPerson}>
        <div>
          name: <input value={newName} onChange={handleNameChange} />
        </div>

        <div>
          number: <input value={newNumber} onChange={handleNumberChange}/>
        </div>

        <div>
          <button type="submit">add</button>
        </div>
      </form>
    </div>
  )
}

const Numbers = ({namesToShow, persons, setPersons}) => {
  const deletePerson = (person) => {
    if (!window.confirm(`Delete ${person.name}?`)) {
      return
    }

    personService
      .remove(person.id)
      .then(() => {
        setPersons(persons.filter(p => p.id != person.id))
      })
      .catch(error => {
        console.error(`Failed to delete person: ${error}`)
      })
  }

  return (
    <div>
      <h2>Numbers</h2>
        {namesToShow.map((person) => (
          <p key={person.id}>{person.name}: {person.number} <button onClick={() => deletePerson(person)}>delete</button></p>
        ))}
    </div>
  )
}

export default App