

import React, { useState } from 'react'
import QuizComp from './components/QuizComp'
import Stepeer from './components/Stepeer';

const App = () => {

   const [st , setStart] = useState(false) ;


  return (
    <div>
        <h3>Hello from the app </h3>

       {/* { st ? "" : <button onClick={()=> setStart(!st)}>Start Quiz</button>  }

      { st &&  <QuizComp />  } */}

      <Stepeer />
    </div>
  )
}

export default App
