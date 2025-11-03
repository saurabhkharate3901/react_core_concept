import React, { useEffect, useRef, useState } from 'react'

function UseRef3() {
    const [val,setVal] = useState('')
    const inputref = useRef(1)

    useEffect(()=>{
      inputref.current += 1
    })

    return (
        <>
        <input 
        type='text'
        value={val}
        onChange={e=>setVal(e.target.value)}
        />
        {/* <h1>current value : {val}</h1> */}
        <h1>Previous value : {inputref.current}</h1>
        </>
    )
}

export default UseRef3
