// =============DIGTAL CLOCK ============
//Updates the dashboard clock with the current system time.
function updateClock() {

    //Finds the clock element in the HTML.
    const clock = document.getElementById("clock");

    if (clock) clock.textContent = new Date.toLocalTimeString();

}
updateClock();

setInterval(updateClock, 1000);