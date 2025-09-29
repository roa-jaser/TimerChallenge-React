import { useState, useRef } from "react";
import ResultModal from "./ResultModal";

export default function TimerChallenge({ title, targetTime }) {
    const [timeExpired, setTimeExpired] = useState(false);
    const timer = useRef();
    const dialog = useRef();
    const [timeRemaining, setTimeRemaining] = useState(targetTime * 1000);

    const timerIsActive =
        timeRemaining > 0 && timeRemaining < targetTime * 1000;

    if (timeRemaining <= 0 && timer.current) {
        clearInterval(timer.current);
        setTimeExpired(true); // خسر
        setTimeRemaining(targetTime * 1000);
        dialog.current.open();
    }

    function handelReset(){
     setTimeRemaining(targetTime * 1000); // إعادة تعيين الوقت
    }

    function handleStart() {
        setTimeExpired(false); // reset
        timer.current = setInterval(() => {
            setTimeRemaining(prev => prev - 10);
        }, 10);
    }

    function handleStop() {
        clearInterval(timer.current);
        setTimeExpired(false); // فاز
        dialog.current.open();
    }

    return (
        <>
            <ResultModal
                ref={dialog}
                targetTime={targetTime}
                remainingTime={timeRemaining}
                onReset={handelReset}
                userLost={timeExpired}
            />

            <section className="challenge">
                <h2>{title}</h2>
                <p className="challenge-time">
                    {targetTime} second{targetTime > 1 ? "s" : ""}
                </p>
                <p>
                    <button onClick={timerIsActive ? handleStop : handleStart}>
                        {timerIsActive ? "Stop" : "Start"} Challenge
                    </button>
                </p>
                <p className={timerIsActive ? "active" : undefined}>
                    {timerIsActive ? "Time is running" : "Timer inactive"}
                </p>
            </section>
        </>
    );
}
