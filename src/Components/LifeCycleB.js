import React, { PureComponent } from 'react'

class LifeCycleB extends PureComponent {
    constructor(props) {
        super(props)

        this.state = {
            name:'saurabh'
        }
        console.log('LifecyleB constructor')
    }
    static getDerivedStateFromProps(){
        console.log('lifecycleB getDerivedStateFromProps ')
        return null
    }

    componentDidMount(){
        console.log("lifecycleB componentDidMount ")
    }

    render() {
        console.log('lifeCycleB render')
        return (
            <div>LifeCycle B
            </div>
        )
    }
}

export default LifeCycleB