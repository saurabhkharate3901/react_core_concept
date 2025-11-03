import React from 'react'

function ChildComp({handleClick}) {
    console.log("ChildComponent rendered");
    return (
        <>
            <button onClick={handleClick}>Click me</button>
        </>
    )
}

export default React.memo(ChildComp)
