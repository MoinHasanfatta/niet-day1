import './App.css'
import Kids from './Kids'
import Adult from './Adult'
import Greet from './Greet'
function App(){

  const favColor = "pink"
  const age = 17
  return (
  <>
  <Greet name="class" />
  <Greet name="students" />
  <Greet name="college" />
  <h1> I like react </h1>
  <h3> React is tricky </h3>
  <h2>{5 * 8}</h2>
  <h3> My Favorite color is {favColor}</h3>
   {age < 18 ? <Kids /> : <Adult /> }
  </>

  )
}

export default App