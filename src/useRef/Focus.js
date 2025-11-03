import React, { useEffect, useRef } from 'react'
//Accessing the DOM node
function Focus() {

   const inputRef = useRef(null)

   useEffect(()=>{
    inputRef.current.focus()
   },[])

    return (
        <>
        <input ref={inputRef}   type='text'/>
        </>
    )
}

export default Focus
