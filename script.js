function clockUpdate() {
    let now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();
    const meridiem = hours >= 12 ? "PM" : "AM";

    hours = hours % 12;
    hours = hours ? hours : 12;
    hours = hours < 10 ? "0" + hours : hours;
    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;
    let time = `${hours}:${minutes}:${seconds} ${meridiem}`;
    document.getElementById("clock").textContent = time;
}

clockUpdate()
setInterval(clockUpdate, 1000);