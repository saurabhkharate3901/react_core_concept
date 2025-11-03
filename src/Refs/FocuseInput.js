import React, { PureComponent } from 'react'
import Input from './Input1'


class FocuseInput extends PureComponent {
    constructor(props) {
        super(props)
      
        this.focuseref = React.createRef()
       
    }

    changeHandler=()=>{
      this.focuseref.current.focusInput()
    }

    render() {
        return (
            <>
            <Input ref={this.focuseref}/>
            <button onClick={this.changeHandler}>Focuse Input</button>
            </>
        )
    }
}

export default FocuseInput