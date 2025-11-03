import React, { PureComponent } from 'react'

import WithCounter from './WithCounter'

class HoverCounter extends PureComponent {
   
    render() {
        const {count,incrementCount} = this.props
        return (
            <>
            <h1 onMouseOver={incrementCount}>  Hover Count is {count}</h1>
            </>
        )
    }
}

export default WithCounter(HoverCounter,5)