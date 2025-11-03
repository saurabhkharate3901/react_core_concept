import React from 'react'
import MethodAsProps1 from './MethodAsProps1'

function MethodAsPropsChild1({handleMethod}) {
    return (
        <>
        <button onClick={handleMethod}>Submit</button>
        </>
    )
}

export default MethodAsPropsChild1
