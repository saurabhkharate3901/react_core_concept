import React, { useState } from "react";



function Demo1() {
    const [value,setvalue] = useState(0)
    return (
        <>
          <button onClick={()=>{setvalue(value+1)}}>click me {value} times</button>
        </>
    )
}

export default Demo1
