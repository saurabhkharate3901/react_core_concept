import React from 'react'

class RefsDemo extends React.Component {
    constructor(props) {
        super(props)

            this.inputRef = React.createRef()
        }   
   componentDidMount(){
    this.inputRef.current.focus()
    console.log(this.inputRef)
   }

   eventhandler= () => {
    alert(this.inputRef.current.value)
   }

    render() {
        return (
            <>
               <input type='text' ref={this.inputRef}/>
               <div>
                  <button onClick={this.eventhandler}>Clicked Me</button> 
               </div>
           </>
        )
    }
}

export default RefsDemo