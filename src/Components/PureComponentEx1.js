import React from 'react'
import PureComponentEx2 from './PureComponentEx2'

class PureComponentEx1 extends React.Component {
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
                <PureComponentEx1 name={this.state.name}/>
                <PureComponentEx2 name={this.state.name}/>
            </div>
        )
    }
}

export default PureComponentEx1