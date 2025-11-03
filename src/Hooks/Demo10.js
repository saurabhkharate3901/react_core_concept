import React, { useState } from 'react'
import Demo9 from './Demo9'

function Demo10() {
    const [display,setDisplay] = useState(true)
    return (
        <>
        <button onClick={()=>{setDisplay(!display)}}>Toggle Button</button>
        {display && <Demo9></Demo9>}
        </>
    )
}

export default Demo10
