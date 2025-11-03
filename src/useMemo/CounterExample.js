import React, { useMemo, useState } from 'react'

function CounterExample() {
    const [count1, setCount1] = useState(0)
    const [count2, setCount2] = useState(0)

    const incrementCount1 = () => {
        setCount1(count1 + 1)
    }

    const incrementCount2 = () => {
        setCount2(count2 + 1)
    }


    const isEven = useMemo(() => {
        let i = 0
        while (i < 2000000000) i++
        return count1 % 2 === 0
    }, [count1])

    // const isEven = () =>{
    //     let i = 0  
    //     while (i < 2000000000) i++
    //     return count1 % 2 === 0
    //    // return console.log('isEven called')
    // }

    return (
        <div>
            <div>
                <button onClick={incrementCount1}>Count one {count1}</button>
                <div>
                    <span>{isEven ? 'Even' : 'Odd'}</span>
                </div>
            </div>
            <div>
                <button onClick={incrementCount2}>Count two {count2}</button>
            </div>
        </div>
    )
}

export default CounterExample
