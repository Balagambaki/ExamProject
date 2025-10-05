// welcome alert
alert("Welcome \uD83D\uDE04")

// Get things from HTML
let display = document.getElementById("display");
let startBtn = document.getElementById("start");
let stopBtn = document.getElementById("stop");
let resetBtn = document.getElementById("reset");
let lapBtn = document.getElementById("lap");
let lapsList = document.getElementById("laps");
let title = document.querySelector("h2"); // this gets the STOPWATCH text

// Time values
let hours = 0;
let minutes = 0;
let seconds = 0;
let milliseconds = 0;

let timer = null;

// Function to show the time
function showTime() {
  let h = hours < 10 ? "0" + hours : hours;
  let m = minutes < 10 ? "0" + minutes : minutes;
  let s = seconds < 10 ? "0" + seconds : seconds;
  let ms = milliseconds < 10 ? "0" + milliseconds : milliseconds;
  display.innerText = `${h}:${m}:${s}:${ms}`;
}

// Start stopwatch
function startTimer() {
  if (timer) return; // stop extra intervals

 // Change title to Reading...
  title.innerText = "Reading...";

  timer = setInterval(() => {
    milliseconds++;
    if (milliseconds == 100) { 
      milliseconds = 0;
      seconds++;
    }
    if (seconds == 60) {
      seconds = 0;
      minutes++;
    }
    if (minutes == 60) {
      minutes = 0;
      hours++;
    }
    showTime();
  }, 10); // 10ms for milliseconds
}

// Stop stopwatch
function stopTimer() {
  clearInterval(timer);
  timer = null;

  // Change title to Stopped
  title.innerText = "Stopped";
}

// Reset stopwatch
function resetTimer() {
  clearInterval(timer);
  timer = null;
  hours = minutes = seconds = milliseconds = 0;
  showTime();
  lapsList.innerHTML = ""; // clear laps

  // Change title to Cleared, then back to Stopwatch after 2 seconds
  title.innerText = "Cleared";
  setTimeout(() => {
    title.innerText = "STOPWATCH";
  }, 2000);
}

// Record Lap
function recordLap() {
  if (hours === 0 && minutes === 0 && seconds === 0 && milliseconds === 0) return;

  let li = document.createElement("li");
  li.innerText = display.innerText;
  lapsList.appendChild(li);

  // Change title to Time Read
  title.innerText = "Time Read";
}

// Button clicks
startBtn.addEventListener("click", startTimer);
stopBtn.addEventListener("click", stopTimer);
resetBtn.addEventListener("click", resetTimer);
lapBtn.addEventListener("click", recordLap);

// Show 00:00:00:00 at the start
showTime();
