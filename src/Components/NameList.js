import React from 'react'

// function NameList() {
//     const names = ['Saurabh' ,'Shivam','Nikhil']
//     const disName = names.map((name)=><h1>{name}</h1>)
//     return (
//         <div>
//            {disName}
//         </div>
//     )
// }

// export default NameList;


function NameList() {
    const person = [{
        id:1,
        name:'Saurabh',
        age:23,
        skill:'React'
    },
    {
        id:1,
        name:'Saurabh',
        age:23,
        skill:'React'

    },
    {
        id:1,
        name:'Saurabh',
        age:23,
        skill:'React'

    }
]

const disPerson = person.map(
    (person) => <h1>I am {person.name}. I am {person.age} year old. I know about {person.skill}</h1>)

    return (
        <div>
        
        </div>
    )
}

export default NameList



