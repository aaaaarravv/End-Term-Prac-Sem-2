import { createContext, useContext } from 'react'
import './App.css'

const UserContext = createContext()

function App() {
  const userData = {
    name: 'Aarav',
    age: 19
  }

  return (
    <UserContext.Provider value={userData}>
      <div>
        <h1>Context API Demo</h1>
        <ParentComponent />
      </div>
    </UserContext.Provider>
  )
}

function ParentComponent() {
  return (
    <div>
      <h2>Parent Component</h2>
      <ChildComponent />
    </div>
  )
}

function ChildComponent() {
  const user = useContext(UserContext)

  return (
    <div>
      <h3>Child Component</h3>
      <p>Name: {user.name}</p>
      <p>Age: {user.age}</p>
      <p>Role: {user.role}</p>
    </div>
  )
}

export default App;