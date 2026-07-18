function randomSignal(){

    let signals=[
        "🟢 BUY",
        "🔴 SELL",
        "🟡 WAIT"
    ];

    return signals[Math.floor(Math.random()*signals.length)];
}

function updateSignals(){

    document.getElementById("eurusd").innerHTML=randomSignal();
    document.getElementById("gbpusd").innerHTML=randomSignal();
    document.getElementById("usdjpy").innerHTML=randomSignal();

}

updateSignals();

setInterval(updateSignals,60000);
