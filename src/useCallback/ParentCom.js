import React, { useState , useCallback} from 'react'
import Title from './Title'
import Count from './Count'
import Button from './Button'

function ParentCom() {
 const [age,setAge] = useState(25)
 const [salary,setSalary] = useState(50000)

 const incrementAge =  useCallback(()=>{
    setAge(age+1)
 },[age])

 const incrementSal = useCallback(()=>{
    setSalary(salary+1000)
 },[salary])

    return (
       <>
       <Title/>
       <Count text='age' count={age}/>
       <Button handleclick={incrementAge}> Increment Age</Button>
       <Count text='Salary' count={salary}></Count>
       <Button handleclick={incrementSal}> Increment Salary</Button>
       </> 
    )
}

export default ParentCom
