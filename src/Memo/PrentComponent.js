import React from 'react'
import MemoDemo from './MemoDemo'

class PrentComponent extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            name:'Saurabh'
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
        console.log("..........Parent Comp...........")
        return (
            <>
            <MemoDemo name={this.state.name}/>
            </>
        )
    }
}

export default PrentComponent