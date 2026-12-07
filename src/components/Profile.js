import React, { useEffect, useState } from 'react'

const Profile = (props) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        console.log("useEffect")
        const timer  = setInterval(() => {
            console.log("Namaste react")
        }, 1000);

        // this will be called on unmount
        return ()=>{
            clearInterval(timer);
            console.log('profile unmounted')
        }
    }, [])

    console.log("render")
    return (
        <div>
            <h2>Profile Component</h2>
            <h3>Name : {props.name}</h3>
            <h3>Count : {count}</h3>

            <button onClick={() => {
                setCount((prev) => prev + 1);
            }}>Inc Count</button>
        </div>
    )
}

export default Profile