import React, { useState } from 'react'

function Demo5() {
    const [val,setVal] = useState([])
     const addval = ()=>{{
        setVal([...val,{
            id:val.length,
            value:Math.floor(Math.random()*10) + 1
        }   
        ])
     }
    }

    return (
       <div>
        <button onClick={addval}>add Value</button>
        <ul>
        {
          val.map((val)=>(<li key={val.id}>{val.value}</li>))
        }
        </ul>
       </div> 
    )
}

export default Demo5
