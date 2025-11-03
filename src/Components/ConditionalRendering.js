import React, { useState } from "react";

// class  ConditionalRendering extends React.Component{
//     constructor(){
//         super();
//         this.state={
//             isLogin:true
//         }
//     }
    
//     // //Using if-else
//     // render(){
//     //         if(this.state.isLogin){
//     //           return <div>Hello Saurabh</div>
//     //         }else{
//     //             return <div>Hello Shivam</div>
//     //         }   
//     // }

// // // using Element variable
// //     render(){
// //         let massage;
// //         if(this.state.isLogin){
// //          massage=<div>Hello Saurabh</div>
// //         }else{
// //          massage=<div>Hello Shivam</div>
// //         }
// //         return(
// //          <div>{massage}</div>
// //      )
// //  }


// // //using Tarnary operator
// // render(){
// //     return(
// //     this.state.isLogin ? <div>saurabh</div> : <div>Shivam</div>
// //     )
// // }

//  //Using short ckt operator
//    render(){
//     return this.state.isLogin && <div>Saurabh</div>
//    }


// }
// export default ConditionalRendering;




function ConditionalRendering() {
    const [val,setVal]=useState(true)
    return (
        <>
           {val ? <h1>is loign </h1>: <h1>not Login</h1> }
        </>
    )
}

export default ConditionalRendering
