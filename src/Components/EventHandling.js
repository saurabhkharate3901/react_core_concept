import React, { useState } from "react";

// function EventHandling(){
//     const [data,setdata]=useState(0);
//     function display(){
//          setdata(data+1)
//     }
//     return(
//         <div>
//             <h1>{data}</h1>
//            <button onClick={display}>Clicked Me</button>
//         </div>
//     )
// }
// export default EventHandling;


// class EventHandling extends React.Component{
//     display() {
//         console.log("button Clicked")
//     }
//     render(){
//         return(
//             <div>
//                <button onClick={this.display}>clicked Me</button>
//             </div>
//         )
//     }
// }
// export default EventHandling;


class EventHandling extends React.Component{
     
    constructor(){
       super();
        this.state={
           msg: "Saurabh Kharate Youtube Channel"
       }
       this.subscribe=this.subscribe.bind(this);
    }

    // subscribe() {
    //    this.setState({
    //         msg:"Thank You for Subscribing"
    //    })
    // }

    subscribe=()=> {
        this.setState({
             msg:"Thank You for Subscribing"
        })
     }

     render (){
         return (
              <div>
                   <h1>{this.state.msg}</h1>
                   {/* <button onClick={()=>{this.subscribe()}}>SubScribe</button> */}
                   {/* <button onClick={this.subscribe.bind(this)}>Clicked Me</button> */}
                   <button onClick={this.subscribe}>SubScribe </button>
              </div>
         );
     }
}
 
export default EventHandling;


