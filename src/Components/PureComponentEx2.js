import React from 'react'

function PureComponentEx2() {
    console.log('Regular component')
    return (
        <div>
            Regular component {this.props.name}
        </div>
    )
}

export default PureComponentEx2
