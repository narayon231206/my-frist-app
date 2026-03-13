import { useState } from 'react'

export default function Counter() {
  const counterStyle = {
    border: '3px solid yellow',
  }
  const ocns = {
    border: '2px solid red',
  }

  const [count, setCount] = useState(0)

  const handleAdd = () => {
    const newcount = count+ 1
    setCount(newcount)
  }
  return (
    <div style={ocns}>
      <div style={counterStyle}>
        <h3>Count:{count}</h3>
        <button onClick={handleAdd}>Add</button>
      </div>
    </div>
  )
}
