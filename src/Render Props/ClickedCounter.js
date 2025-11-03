import React, { PureComponent } from 'react'

class ClickedCounter extends PureComponent {
    

    render() {
        const {count,increment} = this.props
        return (
            <button onClick={increment}>Clicked {count} button</button>
        )
    }
}

export default ClickedCounter