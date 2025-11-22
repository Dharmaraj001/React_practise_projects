import React from 'react'
import { useState } from 'react';

const App = () => {

  let [counter, setcounter] = useState(15)

  //let counter = 5;

  const addvalue = () =>{
    if(counter < 20){
      setcounter(counter+1);
    }
  }

  const removevalue = () => {
    if(counter > 0){
      setcounter(counter-1);
    }
  }

  return (
    <>
    <h1>Hello Welcome {counter}</h1>

    <button onClick={addvalue}> 
       Add value
    </button>
    <br/> <br />
    <button onClick={removevalue}>Remove</button>
    </>
  )
}

export default App
