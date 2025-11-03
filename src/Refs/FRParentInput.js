import React, { PureComponent } from 'react'
import FRInput from './FRInput';

class FRParentInput extends PureComponent {
    constructor(props) {
        super(props)
           this.inputRef=React.createRef();
    }
     
    clickHandler=()=>{
        this.inputRef.current.focus()
    }

    render() {
        return (
            <>
            <FRInput ref={this.inputRef}/>
            <button onClick={this.clickHandler}>Focuse Input</button>
            </>
        )
    }
}

export default FRParentInput