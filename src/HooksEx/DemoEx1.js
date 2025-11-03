import React from 'react'
import { useState, useEffect } from "react";

function DemoEx1() {
    const [count, setCount] = useState(0);

    // useEffect(() => {
    //     setTimeout(() => {
    //       setCount((count) => count + 1);
    //     }, 1000);
    //   });

    useEffect(() => {
      setTimeout(() => {
        setCount((count) => count + 1);
      }, 1000);
    },[]); 

    // useEffect(() => {
    //   setTimeout(() => {
    //     setCount((count) => count + 1);
    //   }, 1000);
    // },[state,props]);

  //  useEffect(() => {
  //   let timer = setTimeout(() => {
  //       setCount((count) => count + 1);
  //     }, 1000);

  //     return () => clearTimeout(timer)

  // }, []);
      
  



    return (
       <>
        <h1>I've rendered {count} times!</h1>
       </> 
    )
}

export default DemoEx1
