import React, { PureComponent } from 'react'
import LifeCycleB from './LifeCycleB'

class LifeCycleA extends PureComponent {
    constructor(props) {
        super(props)

        this.state = {
            name:'saurabh'
        }
        console.log('LifeCycleA Constructor')
    }

    static getDerivedStateFromProps(){
        console.log('lifecycleA getDerivedStateFromProps ')
        return null
    }

    componentDidMount(){
        console.log("lifecycleA componentDidMount ")
    }

    render() {
        console.log('lifeCycleA render')
        return (
            <div>
                LifeCycle A
                <LifeCycleB/>
            </div>
        )
    }
}

export default LifeCycleA