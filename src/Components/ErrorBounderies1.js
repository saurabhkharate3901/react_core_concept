import React from 'react'

function ErrorBounderies1({name}) {
    if(name=='Shivam'){
        throw new Error('Not a Hero')
    }
    return (
        <>
          {name}
        </>
    )
}

export default ErrorBounderies1
