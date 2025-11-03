import React, { PureComponent } from 'react'

class ErrorBounderies2 extends PureComponent {
    constructor(props) {
        super(props)

        this.state = {
            hasError:false
        }
    }

    static getDerivedStateFromError(error){
         return {
            hasError: true
         }
    }

    componentDidCatch(error,info){
        console.log(error)
        console.log(info)
    }

    render() {
       if(this.state.hasError){
        return <h1>Something Went Wrong</h1>
       }
       return <h1>{this.props.children}</h1>
    }
}

export default ErrorBounderies2