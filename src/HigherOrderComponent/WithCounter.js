import React from "react";

const WithCounter = (OrginalComponent,incrementedVal) => {
    class NewComponent extends React.Component{
        constructor(props) {
            super(props)
    
            this.state = {
                count:0
            }
        }
    
        incrementCount = ()=>{
            this.setState((preState)=>{
                return {
                    count:preState.count + incrementedVal
                }
            }) 
        }
    
        render(){
            console.log(this.props.name)
            return(<>
            <OrginalComponent count={this.state.count} incrementCount={this.incrementCount} {...this.props}/>
            
            </>
            )
            
            
        }
    }
    return NewComponent
}

export default WithCounter