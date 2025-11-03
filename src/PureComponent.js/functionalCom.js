import React from 'react'

function FunctionalCom(props) {
    console.log("Functional Comp")
    return (
        <>
         <div>
                functional component  {props.name}
            </div>
        </>
    )
}

export default FunctionalCom
