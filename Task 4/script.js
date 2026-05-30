let timerInterval = null;
let totalElapsedTime = 0; // Tracks running times in total millisecond configurations

function startTimer() {
    // Prevents starting multiple background operational intervals simultaneously
    if (timerInterval !== null) return;
    
    const startTimeStamp = Date.now() - totalElapsedTime;
    
    timerInterval = setInterval(function() {
        totalElapsedTime = Date.now() - startTimeStamp;
        updateDisplayString(totalElapsedTime);
    }, 10); // Updates calculation layouts exactly every 10 milliseconds
}

function stopTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
}

function resetTimer() {
    stopTimer();
    totalElapsedTime = 0;
    updateDisplayString(0);
}

function updateDisplayString(timeInMilliseconds) {
    // Math conversions to parse raw time values
    let minutes = Math.floor(timeInMilliseconds / 60000);
    let seconds = Math.floor((timeInMilliseconds % 60000) / 1000);
    let centiseconds = Math.floor((timeInMilliseconds % 1000) / 10);

    // Padding helper ensures formatting maintains consistent layouts (e.g. 02 instead of 2)
    let formattedMin = minutes.toString().padStart(2, '0');
    let formattedSec = seconds.toString().padStart(2, '0');
    let formattedCsec = centiseconds.toString().padStart(2, '0');

    document.getElementById('time-display').innerText = `${formattedMin}:${formattedSec}:${formattedCsec}`;
}