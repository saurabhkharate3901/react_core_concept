import React from 'react'
import MemoDemo2 from './MemoDemo2'

class MemoDemo1 extends React.Component {
    constructor(props) {
        super(props)

        this.state = {
            name : 'saurabh'
        }
    }

    componentDidMount(){
        setInterval(()=>{
            this.setState({
                name : 'Saurabh'
            })
        },2000)
    }


    render() {
        console.log('parent component')
        return (
            <div>
                <MemoDemo2 name={this.state.name}/>
            </div>
        )
    }
}

export default MemoDemo1