import Batsman from './Batsman';
import Counter from './count';
import './App.css'

function App() {

  const nara =()=>{
    alert("I am sore")
  }
function nara(){
  alert('no seate')
}

const numbers = 10;
const handleAdd = (number)=>{
   const newNum =  number + 10;
  alert(newNum)
}

  return (
    <>

      <h3>Vite + React</h3>
      <Batsman></Batsman>
      <Counter></Counter>
      <button onclicl="handleClick()">Click Me</button>
      <button onClick={nara}>Click Me</button> <br />
      <button onClick={function click(){
        alert("I am sade no mor the ")
      }}>Click Me</button>

      <button onClick={()=>{
        alert('no no no')
      }}>Click M </button>



      <button onClick={()=>handleAdd(numbers)}>Click add Me</button>


    </>
  )
}

export default App
