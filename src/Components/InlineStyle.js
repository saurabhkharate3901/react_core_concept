import React from 'react'

function InlineStyle() {
     let heading = {
        fontSize:'72px',
        color : 'red'
     }
    return (
        <div>
           <h1 style={heading}>Inline Style</h1>
        </div>
    )
}

export default InlineStyle
