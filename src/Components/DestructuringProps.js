import React,{useState} from "react";

// function DestructuringProps({name,surname}){
//     return(
//         <div>
//             <h1>My name is {name} {surname}</h1> 
//         </div>
//     )
// }

// export default DestructuringProps;



function DestructuringProps(props){
    const {name,surname} = props
    return(
        <div>
            <h1>My name is {name} {surname}</h1> 
        </div>
    )
}

export default DestructuringProps;


// class DestructuringProps extends React.Component{
//     render(){
//         const {name,surname} = this.props
//         const {state1,state2} = this.state
//         return(
//             <div>
//                <h1>My Name is {name} {surname}</h1>
//             </div>
//         )
//     }
// }
// export default DestructuringProps;


// //Destructuring state using Function
// function DestructuringProps(){
//     const [data,setState] = useState(0)
//     function update(){
//         setState(data+1)
//     }
//     return (
//           <div>
//             <h1>{data}</h1>
//             <button onClick={update}>Change State</button>
//           </div>
//     );
// }
// export default DestructuringProps;