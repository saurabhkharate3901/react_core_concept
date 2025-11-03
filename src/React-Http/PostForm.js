import React, { PureComponent } from 'react'
import axios from 'axios'

class PostForm extends PureComponent {
    constructor(props) {
        super(props)
        this.state = {
            userId:'',
            body:'',
            title:''
        }
    }
    
    changehandler = (e)=>{
        this.setState({ [e.target.name] : e.target.value})
    }

    submithandler=(e1)=>{
    e1.preventDefault()
    console.log(this.state)
    axios.post('https://jsonplaceholder.typicode.com/posts',this.state)
    .then((response)=>{
       console.log(response)
    }).catch((err)=>{
        console.log(err)
    })
    }

    render() {
        const {userId,body,title} = this.state
        return (
            <>
            <form onSubmit={this.submithandler}>
                <div>
                  <input 
                  type='text' 
                  name='userId' 
                  value={userId} 
                  onChange={this.changehandler}/>
                </div>
                <div>
                  <input 
                  type='text' 
                  name='body' 
                  value={body} 
                  onChange={this.changehandler}/>
                </div>
                <div>
                  <input 
                  type='text' 
                  name='title' 
                  value={title} 
                  onChange={this.changehandler}/>
                </div>
            </form>
            <button type='submit'>Submit</button>
            </>
        )
    }
}

export default PostForm