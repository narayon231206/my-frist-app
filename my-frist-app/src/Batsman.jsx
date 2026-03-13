import { useState } from 'react'

export default function Batsman() {
  const [runs, setRuns] = useState(0)

  const [sixs , setSixes]= useState(0)

  const handlsingles = () => {
    const newsingles = runs + 1
    setRuns(newsingles)
  };
  const handlFour = ()=>{
    const newFour = runs + 4
    setRuns(newFour)
  };

  const handlSix = ()=>{
    const newSix = runs + 6
    const newSixs = sixs+1
    setRuns(newSix)
    setSixes(newSixs)
  };



  return (
    <div>
      <h3>Player: Bangle Batsman</h3>

      <h2>six : {sixs}</h2>

      {
        runs>50 && <p>You Scor:50 </p>
      }
      <h1>Score : {runs}</h1>
      <button onClick={handlsingles}>singles</button>
      <button onClick={handlFour}>Four</button>
      <button onClick={handlSix}>Six</button>
    </div>
  )
}
