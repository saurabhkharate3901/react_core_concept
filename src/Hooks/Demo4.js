import React, { useState } from 'react'

function Demo4() {
    const [items,setVal] = useState([])

    const addItems = ()=>{{
        setVal([...items,{
            id:items.length,
             
        }
        ])
    }
    }

    return (
        <div>
            <button onClick={addItems}>Add Number</button>
         <ul>
            {
             items.map((items)=>(<li key={items.id}>{items.value}</li>))
            }
        </ul>
    </div>
    )
}

export default Demo4

