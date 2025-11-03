import React, { useEffect, useRef, useState } from 'react'

function UserRef1() {
    const mutableVariable = useRef(0);
 
    const increment = () => {
        mutableVariable.current += 1;
    };

    return (
        <>
         <div>
            <p>{mutableVariable.current}</p>
            <button onClick={increment}>Increment</button>
        </div>
        </>
    )
}

export default UserRef1
