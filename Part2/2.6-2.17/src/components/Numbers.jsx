import personService from '../services/phone'

const Numbers = ({namesToShow, setPersons, setMessage, setType}) => {
  const deletePerson = (person) => {
    if (!window.confirm(`Delete ${person.name}?`)) {
      return
    }

    personService
      .remove(person.id)
      .then(() => {
        setPersons(currentPerson => currentPerson.filter(p => p.id !== person.id))
        setType('notif')
        setMessage(`Deleted ${person.name}`)
        setTimeout(() => setMessage(null), 5000)
      })
      .catch(error => {
        setType('error')
        setMessage(`Failed to delete ${person.name}`)
        setTimeout(() => setMessage(null), 5000)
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

export default Numbers