import React, { useState } from 'react'
import MethodAsPropsChild1 from './MethodAsPropsChild1'

function MethodAsProps1() {
    const [ val,setVal] = useState(0)

    const increment = ()=>{
        setVal(val+1)
    }
    return (
        <>
          {val}
           <MethodAsPropsChild1 handleMethod={increment}/>
        </>
    )
}

export default MethodAsProps1
