import { useState, useEffect } from "react";

export default function QuestionTimer({ timeout, onTimeout , mode}) {
  const [remaingTime, setRemainingTime] = useState(timeout);
  useEffect(() => {
    console.log('setting timeout');
    
    const timer = setTimeout(onTimeout, timeout);
    return ()=>{
        clearTimeout(timer);
    };
}, [onTimeout, timeout]);

  useEffect(() => {
    console.log('setting interval');
    
    const interval = setInterval(() => {
      setRemainingTime((prevRemainingTime) => prevRemainingTime - 100);
    }, 100);
    return ()=>{
        clearInterval(interval);
    };
  }, []);

  return (
    <progress id="question-time" value={remaingTime} max={timeout} className={mode}></progress>
  );
}

