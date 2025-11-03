import React, { PureComponent } from 'react'

class PureComp extends PureComponent {
    constructor(props) {
        super(props)

        this.state = {
            
        }
    }

    render() {
        console.log("Pure component")
        return (
           <>
            <div>
                Pure component  {this.props.name}
            </div>
           </> 
        )
    }
}

export default PureComp