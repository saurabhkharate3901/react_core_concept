import React, { PureComponent } from 'react'
import axios from 'axios'

class PostList extends PureComponent {
    constructor(props) {
        super(props)

        this.state = {
            posts:[],
            error:[]
        }
    }

    componentDidMount(){
        axios.get('https://jsonplaceholder.typicode.com/posts ')
            .then((response)=>{
               console.log(response)
               this.setState({posts:response.data})
            }).catch((err)=>{
                console.log(err)
                this.setState({errormsg:"Something Went Wrong"})
            })
    }

    render() {
        const {posts,errormsg} = this.state
        return (
            <>
            PostList 
      
         {  posts.lengths ? posts.map((post)=><div key={post.id}>title={post.title}</div> ) : null  }
         {    errormsg ?    <div>{errormsg}</div>  : null     }
            </>
        )
    }
}

export default PostList