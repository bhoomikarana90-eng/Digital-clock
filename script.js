function updateClock() {
    let now = new Date();
    
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    let timeString = `${padZero(hours)}:${padZero(minutes)}:${padZero(seconds)}`;
    document.getElementById('time').textContent = timeString;

    let day = now.getDate();
    let month = now.getMonth() + 1; // Months are 0-indexed
    let year = now.getFullYear();

    let dateString = `Date: ${padZero(day)}/${padZero(month)}/${year}`;
    document.getElementById('date').textContent = dateString;
}

function padZero(num) {
    return num < 10 ? '0' + num : num;
}

updateClock();
setInterval(updateClock, 1000);