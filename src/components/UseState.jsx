import React, { useState } from 'react'

const UseState = () => {

    const [val, setVal] = useState({name:"arish",isBanned:false})

  return (

    <>
    <div>
        <button onClick={()=>{setVal({...val,gender:"male"})
         console.log(val);
    }}>Click me</button>    
    
    </div>
     </>

  )
}

export default UseState