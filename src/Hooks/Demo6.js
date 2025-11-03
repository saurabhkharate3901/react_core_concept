import React, { useEffect, useState } from 'react'

function Demo6() {
    const [val,setval]=useState(0)
    useEffect(()=>{
        document.title=`click me ${val} times`
    })
    return (
        <>
        <button onClick={()=>{setval(val+1)}}>click me {val} times</button>
        </>
    )
}

export default Demo6
