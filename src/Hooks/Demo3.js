import React, { useState } from 'react'

function Demo3() {
    const [name,setName] = useState({firstName:'',lastName:''})
    return (
        <>
        <input type='text' value={name.firstName} onChange={e=>setName({...name,firstName:e.target.value})}/>
        <input type='text'  value={name.lastName} onChange={e=>setName({...name,lastName:e.target.value})}/>
        <div>
        First Name : {name.firstName}
        </div>
        <div>
        Last Name : {name.lastName}
        </div>
        <h2>{JSON.stringify(name)}</h2>
        </>
    )
}

export default Demo3
