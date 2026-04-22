var nClicks = 0;
var startTime = null;
var cps = 0;

function startStopwatch() {
    document.getElementById("lapDisplay").innerHTML = "<p>Clicks</p>" + nClicks;
    nClicks = nClicks + 1;

    if (nClicks === 1) {
        startTime = new Date();
        document.getElementById("startButtonDisplay").innerHTML = "Clicks";
    }
}

function updateTime() {
    if (nClicks > 0) {
        var currentTime = new Date();
        var elapsedTime = (currentTime - startTime) / 1000;
        cps = (nClicks / elapsedTime).toFixed(2);
        document.getElementById("timeDisplay").innerHTML = "<p>Clicks Per Second</p>" + cps; 
    }
}

setInterval(updateTime, 100);
