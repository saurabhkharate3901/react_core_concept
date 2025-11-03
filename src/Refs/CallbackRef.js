import React from 'react'

class CallbackRef extends React.Component {
    constructor(props) {
        super(props)
            this.inputRef = React.createRef()
            this.cbref = null

            this.setcbref = (element)=>{
                this.cbref=element
            }
        }   
   componentDidMount(){
    if(this.cbref){
    this.cbref.focus()
   }
}

   eventhandler= () => {
    alert(this.inputRef.current.value)
   }

    render() {
        return (
            <>
               <input type='text' ref={this.inputRef}/>
               <input type='text' ref={this.setcbref}/>
               <div>
                  <button onClick={this.eventhandler}>Clicked Me</button> 
               </div>
           </>
        )
    }
}

export default CallbackRef