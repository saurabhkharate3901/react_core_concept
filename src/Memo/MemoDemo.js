import React from 'react'

function MemoDemo({name}) {
    console.log("Rendering Child Comp")
    return (
        <>
        {name}
        </>
    )
}

export default React.memo(MemoDemo)
