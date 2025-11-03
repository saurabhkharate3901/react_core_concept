import React, { useEffect, useState } from 'react'

function Demo7() {
    const [value,setValue] = useState(0)
    const [name,setName] = useState('')
    useEffect(()=>{
        console.log('UseEffect is called')
        document.title=`Clicked me ${value} times`
    },[value])
    
    return (
        <>
        <input type='text' value={name} onChange={(e)=>{setName(e.target.value)}}/>
        <button onClick={()=>{setValue(value+1)}}>Clicked me {value} times</button>
        </>
    )
}

export default Demo7
