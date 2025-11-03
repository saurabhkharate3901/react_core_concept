import React, { PureComponent } from 'react'

class Form extends PureComponent {
    constructor(props) {
        super(props)

        this.state = {
            username:'',
            comment:'',
            SelectCity:'Mumbai'
        }
    }

    oneventchange=(event)=>{
       this.setState({
        username:event.target.value
       }
     )
    }

    changecomment=(event1)=>{
       this.setState({
        comment:event1.target.value
       })
    }

    changeSelectCiy=(event2)=>{
       this.setState({
        SelectCity:event2.target.value
       })
    }

    formSubmit = (eve)=>{
        alert(`Username ${this.state.username} massage ${this.state.comment} City ${this.state.SelectCity}`)
        eve.preventDefault()
    }

    render() {
        return (
           <form onSubmit={this.formSubmit}>
             <div>
                <label>Username</label>
                <input type='text' value={this.state.username} onChange={this.oneventchange}/>
             </div>

             <div>
                <label>Comment</label>
                <textarea type='text' value={this.state.comment} onChange={this.changecomment}></textarea>
             </div>

             <div>
                <label>Select City</label>
                <select value={this.state.SelectCity} onChange={this.changeSelectCiy}>
                    
                    <option value='Pune'>Pune</option>
                    <option value='Mumbai'>Mumbai</option>
                    <option value='Satara'>Satara</option>
                    <option value='Sangli'>Sangli</option>
                </select>
             </div>
             <button type='submit'>Submit</button>
           </form> 
        )
    }
}

export default Form