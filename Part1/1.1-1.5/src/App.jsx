const App = () => {
  const course = 'Half Stack application development'
  const parts = [
    {
      name: 'Fundamentals of React',
      exercises: 10
    },
    {
      name: 'Using props to pass data',
      exercises: 7
    },
    {
      name: 'State of a component',
      exercises: 14
    }
  ]

  return (
    <>
      <Header course={course}/>
      <Content parts={parts} />
      <Total parts={parts} />
    </>
  )
}

const Header = (param) => {
  return (
    <div>
      <h1>{param.course}</h1>
    </div>
  )
}

const Content = (param) => {
  return (
    <div>
      <Part part={param.parts[0].name} exercise={param.parts[0].exercises}/>
      <Part part={param.parts[1].name} exercise={param.parts[1].exercises}/>
      <Part part={param.parts[2].name} exercise={param.parts[2].exercises}/>
    </div>
  )
}

const Total = (param) => {
  return (
    <div>
      <p>Number of exercises {param.parts[0].exercises + param.parts[1].exercises + param.parts[2].exercises}</p>
    </div>
  )
}

const Part = (param) => {
  return (
    <div>
      <p>{param.part} {param.exercise}</p>
    </div>
  )
}

export default App