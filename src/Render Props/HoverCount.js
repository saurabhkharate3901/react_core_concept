import React, { PureComponent } from 'react'

class HoverCount extends PureComponent {
    
    render() {
        const {count,increment} = this.props
        return (
            <button onMouseOver={increment}>Moves {count} button</button>
        )
    }
}

export default HoverCount