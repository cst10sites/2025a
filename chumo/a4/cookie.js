var totalClicks = 0;
var totalCookies = 0;
var cookieDisplay = document.getElementById("cookieDisplay");
var cpsDisplay = document.getElementById("cpsDisplay");
var cookie = document.getElementById("cookie");
var startTime;
var cps = 10;

setInterval(updateDisplay, 42);

function clickCookie() {
    if (totalClicks == 0)
    {
        startTime = new Date();
        setInterval(updateCPS, 100);
    }
    totalClicks++;
    totalCookies++;
}

function updateCPS() {
    let currentTime = new Date();
    cps = Math.round(totalClicks / ((currentTime - startTime) / 1000) * 10000) / 10000;
}


function updateDisplay() {
    cookieDisplay.innerHTML = "Cookies: " + String(totalClicks);
    cpsDisplay.innerHTML = "CPS(As fast as possible; don't let cookie die!): " + String(cps);
    cookie.style.width = String(cps * 40) + "px";
}