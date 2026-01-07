import { useEffect , useState } from 'react'

const DEFAULT_TIME = 300;

function App() {
  
  const [time , setTime] = useState(DEFAULT_TIME);
  const [isRunning , setIsRunning] = useState(false);
  const [isEditing , setIsEditing] = useState(false);
  const [inputValue , setInputValue] = useState("");


  useEffect(() => {
    let intervalId;

    if(isRunning && time > 0 && !isEditing){
      intervalId = setInterval(() => {
        setTime((prev) => prev - 1);
      },1000);
    }

    return () => 
      clearInterval(intervalId);
  },[isRunning,time,isEditing]);

  useEffect(() => {
    if(time === 0){
      setIsRunning(false);
    }
  },[time]);

  const formatTime = () => {
    const minutes = String(Math.floor(time/60)).padStart(2 , 0);
    const seconds = String(time % 60).padStart(2 , 0);
    return `${minutes}:${seconds}`;
  };


  const handleEdit = () => {
    setIsEditing(true);
    setIsRunning(false);
    setInputValue(time);
  };

  const saveEdit = () => {
    const newTime = Number(inputValue);
    if(!isNaN(newTime) && newTime >= 0){
      setTime(newTime);
    }
    setIsEditing(false);
  };

  const handleReset = () => {
    setIsRunning(false);
    setTime(DEFAULT_TIME);
    setIsRunning(false);
  };


  return (
   <div className='container'>
    <h1>CountDown-Timer</h1>

    {isEditing ? (
      <input type="number"
      value={inputValue}
      onChange={(e) => 
        setInputValue(e.target.value)}
        onBlur={saveEdit} 
        onKeyDown={(e) => e.key === "Enter" && saveEdit()}
        autoFocus/>
    ): (
      <div className={`timer ${time === 0 ? "zero" : ""}`}
      onClick={handleEdit}>
        <div>Edit Time</div>
        <br />
        {formatTime()}
        
      </div>
    )}
<br />
    <div className='buttons'>
      <button onClick={() => setIsRunning((prev) => !prev)}
        disabled={time === 0}>

        {isRunning ? "Stop" : "Start"}
        </button>

        <button onClick={handleReset}>
      Reset
        </button>
    </div>
    {time === 0 && 
    <p className='done'>Time is Up!</p>}
   </div>
  );
}

export default App
