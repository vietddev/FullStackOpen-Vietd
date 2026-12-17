const express = require('express')
const morgan = require('morgan')

const app = express()
const now = new Date()

app.use(express.json())
app.use(morgan('tiny'))
app.use(morgan(':method :url :status :total-time 3 :user-agent'))

let persons = [
    { 
      "id": "1",
      "name": "Arto Hellas", 
      "number": "040-123456"
    },
    { 
      "id": "2",
      "name": "Ada Lovelace", 
      "number": "39-44-5323523"
    },
    { 
      "id": "3",
      "name": "Dan Abramov", 
      "number": "12-43-234345"
    },
    { 
      "id": "4",
      "name": "Mary Poppendieck", 
      "number": "39-23-6423122"
    }
]

const generateId = () => {
    return Math.floor(Math.random() * 2 ** 50)
}

const unknownEndpoint = (request, response) => {
  response.status(404).send({ error: 'unknown endpoint' })
}

app.use(unknownEndpoint)

app.get('/api/persons', (request, response) => {
    response.json(persons)
})

app.get('/api/persons/:id', (request, response) => {
    const id = request.params.id
    const person = persons.find(p => p.id === id)

    if (person) {
        response.json(person)
    }
    else {
        response.status(404).end()
    }
})

app.get('/info', (request, response) => {
    response.send(`
        <p>
            Phonebook has info for ${persons.length}
        </p>
        <p>
            ${now.toString()}
        </p>
        `)
})

app.delete('/api/persons/:id', (request, response) => {
    const id = request.params.id
    persons = persons.filter(p => p.id !== id)

    response.status(204).end()
})

app.post('/api/persons', (request, response) => {
    const body = request.body
    const name = body.name
    const number = body.number

    if (!name) {
        return response.status(400).json({ 
        error: 'name missing' 
        })
    }
    else if (!number) {
        return response.status(400).json({ 
        error: 'number missing' 
        })
    }
    else if (persons.find(p => p.name === name)) {
        return response.status(400).json({ 
        error: 'name must be unique' 
        })
    }

    const person = {
        name,
        number,
        id: generateId(),
    }

    persons.concat(person)
    response.json(person)
})

const PORT = 3001
app.listen(PORT, () => {
    console.log(PORT)
})