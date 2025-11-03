import React, { useEffect, useState } from 'react'

function Demo9() {
    const [x,setX] = useState(0)
    const [y,setY] = useState(0)

   const setXandY = (e) => {
        console.log("Mouse Event")
        setX(e.clientX)
        setY(e.clientY)
    }

    useEffect(()=>{
       console.log('Use effect call')
       window.addEventListener('mousemove',setXandY)

       return()=>{
        console.log('Unmounting component')
        window.removeEventListener('mousemove',setXandY)
       }
    },[])

    return (
        <>
        X-{x} and Y-{y}
        </>
    )
}

export default Demo9
