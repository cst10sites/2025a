var nClicks = 0;
var startTime = new Date().getTime();
var cps = 0; 

function startStopwatch() {
    if (nClicks == 0) {
        startTime = new Date().getTime(); 
    }

    nClicks++; 

    var currentTime = new Date().getTime(); 
    var elapsedTime = (currentTime - startTime) / 1000; 

    
    cps = nClicks / elapsedTime;

    document.getElementById("ClicksPerSecondDisplay").innerHTML = cps.toFixed(2); 
    document.getElementById("ClicksDisplay").innerHTML = nClicks + 1; 
    nCLicks = nClicks + 1
}

setInterval(updateTime, 100);

function updateTime() {
    if (nClicks > 0) {
        var currentTime = new Date().getTime();
        var elapsedTime = (currentTime - startTime) / 1000; 
        document.getElementById("timeDisplay").innerHTML = elapsedTime.toFixed(2); 
    }
}