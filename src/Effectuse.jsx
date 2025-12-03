import React, { useEffect, useState } from 'react'

const Effectsuse = () => {
    const [counter, setcounter] = useState(0)


    const increment = () => {

        setcounter(counter + 1)
        console.log(`incrementd ${counter + 1}`)



    }
    let decreement = () => {

        setcounter(counter - 1)

        console.log(`decreemented ${counter - 1}`)

    }

    useEffect(() => {
        console.log(`you clicked :${counter} times`)

    }, [counter])

    return (
        <>
            <div>effectsuse</div>
            <button onClick={increment}>Increemenet</button>
            <button onClick={decreement}>Decrement</button>
        </>

    )
}


export default Effectsuse
