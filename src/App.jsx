import './App.css'
import  Head from './Head.jsx'

function App() {

  return (
    <>
    <div>
      {/* // This works */}
      <Head />
      
       <Head></Head> {/*// This works good */}

      {Head()} 
      {/* // This also works js expresion we are calling a function so it is in {} this is component */}
      <h1>hello this is component composition component inside component</h1>
    </div>
    </>
  )
}

export default App
