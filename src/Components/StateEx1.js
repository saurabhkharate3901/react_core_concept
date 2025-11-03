import React, { useState } from 'react';

// function StateEx1 (){
//     let [data,setstate] = useState(0);
//     function Event(){
//         setstate(data+1);
//     }
//     return (
//         <div>
//             <h1>{data}</h1>
//           <h1><button onClick={Event}>Clicked me</button></h1>
//         </div>
//     )
// }

// export default StateEx1;

// class StateEx1 extends React.Component{
//     constructor(){
//        super();
//        this.state={
//              msg:'Please Subscribe my Channel'
//        }
//     }

//     change(){
//       this.setState({
//         msg:'ThankTou For Subscribing my Channel !!'
//       })
//     }

//     render(){
//         return (
//             <div>
//                   <h1>{this.state.msg}</h1>
//                   <h1><button onClick={()=>{this.change()}}>Clicked me</button></h1>
//             </div>
//         );
//     }
// }

// export default StathteEx1;

// class StateEx1 extends React.Component{
//        constructor(){
//         super();
//          this.state={
//             count:0
//          }
//        }
      
//        Increment (){
//         this.setState({
//             count:this.state.count+1
//         })
//        }

//     render(){
//         return(
//             <div>
//                 <h1>{this.state.count}</h1>
//                 <h1><button onClick={()=>{this.Increment()}}>Increment</button></h1>

//             </div>
//         )
//     }
// }
// export default StateEx1;

class StateEx1 extends React.Component{
    constructor(){
     super();
      this.state={
         count:0
      }
    }
   
    Increment (){
    //  this.setState({
    //      count:this.state.count+1
    //  },()=>{
    //     console.log("Callback Value " +this.state.count )
    //  })
    //     console.log(this.state.count )
     
      this.setState(prevState=>({
             count: prevState.count+1
      }))
      console.log(this.state.count)
    }

    callFiveTime(){
        this.Increment()
        this.Increment()
        this.Increment()
        this.Increment()
        this.Increment()
    }

 render(){
     return(
         <div>
             <h1>Count {this.state.count}</h1>
             <h1><button onClick={()=>{this.callFiveTime()}}>Increment</button></h1>

         </div>
     )
 }
}
export default StateEx1;