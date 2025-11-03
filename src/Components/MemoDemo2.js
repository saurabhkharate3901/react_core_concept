import React from 'react'

function MemoDemo2({name}) {
    console.log('Child memo component')
    return (
        <div>
            {name}
        </div>
    )
}

export default React.memo(MemoDemo2)
