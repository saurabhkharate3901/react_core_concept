import React, { useState } from 'react'

function Demo2() {
    const initialVal =0
    const [value,setValue]=useState(initialVal)
    return (
        <>
        Count:  {value}
        <div>
        <button onClick={()=>{setValue(initialVal)}}>Reset</button>
        <button onClick={()=>{setValue(value+1)}}>Increment</button>
        <button onClick={()=>{setValue(value-1)}}>Decrement</button>
        <button onClick={()=>{setValue(value+5)}}>Decrement by 5</button>
        </div>
        </>
    )
}

export default Demo2
