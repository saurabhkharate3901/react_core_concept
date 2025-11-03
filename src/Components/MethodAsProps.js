import React from "react";
import MethodAsPropsChild from "./MethodAsPropsChild";

class MethodAsProps extends React.Component{
    constructor(){
        super();
        this.state={
            parentName : 'Saurabh'
        }
        this.changeParent=this.changeParent.bind(this);
    }

    changeParent(){
        alert(`Hello ${this.state.parentName}`);
     }
    // changeParent(childName){
    //    alert(`Hello ${this.state.parentName} from ${childName}`);
    // }

    render(){
        return(
            <div>
                <MethodAsPropsChild handlerMethod={this.changeParent}/>
            </div>
        );
    }
}
export default MethodAsProps;