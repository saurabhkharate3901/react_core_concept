import React from 'react';

const PropsEx1 = (props) => {
    return (
        <div>
            <h1>Hello {props.class}</h1>
             {props.children}
        </div>
    ) 
}

export default PropsEx1;

// class PropsEx1 extends React.Component{
//     render(){
//         return(
//             <div>
//                 <h1>My Name is {this.props.class}</h1>
//                 {this.props.children}
//             </div>
//         )
//     }
// }

// export default PropsEx1;