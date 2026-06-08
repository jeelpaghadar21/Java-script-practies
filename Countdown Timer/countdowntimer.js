let time = 10;

let countdown = setInterval(function () {
  document.getElementById("timer").innerHTML = time;

  time--;

  if (time < 0) {
    clearInterval(countdown);
    document.getElementById("timer").innerHTML = "Time's Up!";
  }
}, 1000);
