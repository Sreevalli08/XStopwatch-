import React, {useState, useEffect} from "react" ;

function StopWatch(){

    const [seconds, setSeconds] = useState(0);
    const [isRunning, setIsRunning] = useState(false);

    useEffect(() => {

        let timer;
        if(isRunning) {

            timer = setInterval(() => {

                setSeconds((prev) => prev + 1);
            }, 1000);
        }

        return () => clearInterval(timer);
    }, [isRunning]);

    //format time as m : ss

    const formatTime = () => {
        const minutes = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${minutes}:${secs.toString().padStart(2, "0")}`;
    };

    const handleStartStop = () => {

        setIsRunning((prev) => !prev);
    };

    const handleReset = () => {

        setSeconds(0);
        setIsRunning(false);
    };

return (

    <div>

        <h1>Stopwatch</h1>
        <p>Time: {formatTime()}</p>

        <button onClick={handleStartStop}>{isRunning ? "Stop"  : "Start"}</button>
        <button onClick={handleReset}>Reset</button>

    </div>
);

}

export default StopWatch;