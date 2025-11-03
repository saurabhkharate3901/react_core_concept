import React from "react";

function MethodAsPropsChild(props){
    return(
        <div>
           <button onClick={props.handlerMethod}>Submit</button> 
          {/* <button onClick={()=>props.handlerMethod('child')}>Submit</button> */}
        </div>
    )
}
export default MethodAsPropsChild;