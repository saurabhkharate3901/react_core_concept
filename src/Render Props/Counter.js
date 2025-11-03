import React, { PureComponent } from 'react'

class Counter extends PureComponent {
        constructor(props) {
            super(props)
    
            this.state = {
                count:0
            }
        }
    
        increment=()=>{
            this.setState((prvState)=>{
                return{
                    count:prvState.count+1
            }
        })
        }

    render() {
        return (
            <>
            {this.props.render(this.state.count,this.increment)}
            </>
        )
    }
}

export default Counter