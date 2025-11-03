import React, { useState } from 'react'

function TwoWay() {
     const [name, setName] = useState('')

    const handleChange = (e) => {
        setName(e.target.value)
    }
  return (
    <div>
      <label>
        Enter text :
      </label>
        <input
          type="text"
          value={name} 
          onChange={handleChange} 
        />
     
      <h1>{name}</h1>
    </div>
  );
  
}

export default TwoWay
