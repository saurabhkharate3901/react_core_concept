import React from 'react'
import FunctionalCom from './functionalCom'
import PureComp from './PureComp'

class MainFile extends React.Component {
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
        console.log('Parent component')
        return (
            <div>
                Parent component
                <PureComp name={this.state.name}/>
                <FunctionalCom name={this.state.name}/>
            </div>
        )
    }
}

export default MainFile