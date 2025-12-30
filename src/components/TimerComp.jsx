






import React, { useEffect, useState } from 'react'

const TimerComp = ({timer,index}) => {

  const [time , setTime] = useState(timer) ;

  useEffect(()=>{
      setTime(timer) ;

  },[index,timer])

  useEffect(()=>{

    if (time <= 0) return;

  const interval =  setInterval(()=>{

    setTime((prev)=> prev - 1000);


    },1000)

    return () => clearInterval(interval);

  },[time]) ;


  function getFormattedTime(millisecond){

      let total_seconds = parseInt(Math.floor(millisecond/1000)) ;



      let total_minutes = parseInt(Math.floor(total_seconds/60)) ;




      let total_hours = parseInt(Math.floor(total_minutes/60))   ;


      let seconds = parseInt(total_seconds%60) ;
      let minutes = parseInt(total_minutes%60) ;

      let hours = parseInt(total_hours%60) ;




      return `${hours} : ${minutes} : ${seconds}`;
      


  }



  return (
    <div>

       <div>{getFormattedTime(time)}</div>

    </div>
  )
}

export default TimerComp
