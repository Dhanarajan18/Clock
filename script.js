//WORLD CLOCK

const countrySelect = document.getElementById("country");
const countryName = document.getElementById("country-name");
const hours = document.getElementById("hours");
const minutes = document.getElementById("minutes");
const seconds = document.getElementById("seconds");

if(countrySelect){
    function updateTime(){
        const timeZone = countrySelect.value;
        const now = new Date().toLocaleString("en-US",{ timeZone });
        const date = new Date(now);
        hours.textContent = String(date.getHours()).padStart(2,"0");
        minutes.textContent = String(date.getMinutes()).padStart(2,"0");
        seconds.textContent = String(date.getSeconds()).padStart(2,"0");
    }

    setInterval(updateTime,1000);

    countrySelect.addEventListener("change" , () => {
        countryName.textContent = countrySelect.options[countrySelect.selectedIndex].text;
        updateTime();
    });
    updateTime();
}

//STOPWATCH

let swInterval;
let swRunning = false;
let swHours = 0; swMinutes = 0; swSeconds = 0; swMilliseconds = 0;
const swHoursEl = document.getElementById("sw-hours");
const swMinutesEl = document.getElementById("sw-minutes");
const swSecondsEl = document.getElementById("sw-seconds");
const swMillisecondsEl = document.getElementById("sw-milliseconds");
const lapsEl = document.getElementById("laps");

if(swHoursEl){
    document.getElementById("start").onclick = () => {
        if(!swRunning){
            swRunning = true;
            swInterval = setInterval(() => {
                swMilliseconds += 10;
                if(swMilliseconds >= 1000){
                    swMilliseconds = 0;
                    swSeconds++;
                }
                if(swSeconds >= 60){
                    swSeconds = 0;
                    swMinutes++;
                }
                if(swMinutes >= 60){
                    swMinutes = 0;
                    swHours++;
                }

                swHoursEl.textContent = String(swHours).padStart(2,"0");
                swMinutesEl.textContent = String(swMinutes).padStart(2,"0");
                swSecondsEl.textContent = String(swSeconds).padStart(2,"0");
                swMillisecondsEl.textContent = String(swMilliseconds / 10).padStart(2,"0")
            }, 10);
        }
    };

    document.getElementById("stop").onclick = () => {
        clearInterval(swInterval);
        swRunning = false;
    };

    document.getElementById("reset").onclick = () => {
        clearInterval(swInterval);
        swRunning = false;
        swHours = swMinutes = swSeconds = swMilliseconds = 0;
        swHoursEl.textContent ="00";
        swMinutesEl.textContent ="00";
        swSecondsEl.textContent ="00";
        swMillisecondsEl.textContent ="00";
        lapsEl.innerHTML="";
    };

    document.getElementById("lap").onclick = () => {
        const lapTime = `${swHoursEl.textContent}:${swMinutesEl.textContent}:${swSecondsEl.textContent}.${swMillisecondsEl.textContent}`;
        const li = document.createElement("li");
        li.textContent = "Lap - " + lapTime;
        lapsEl.appendChild(li);
    };
}

//ALARM

const alarmList = document.getElementById("alarm-list");
const alarmTimeInput = document.getElementById("alarm-time");
const setAlarmBtn = document.getElementById("set-alarm");
const alarmSound = document.getElementById("alarm-sound");
let alarms = [];

if(setAlarmBtn){
    setAlarmBtn.onclick = () => {
        const alarmTime = alarmTimeInput.value;
        if(!alarmTime) return alert("Please select a time!");
        alarms.push(alarmTime);
        const li = document.createElement("li");
        const span = document.createElement("span");
        span.textContent = alarmTime;
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "delete";
        deleteBtn.classList.add("delete-btn");
        deleteBtn.onclick = () => {
        alarms = alarms.filter((time) => time !== alarmTime);
        li.remove();
    };
    li.appendChild(span);
    li.appendChild(deleteBtn);
    alarmList.appendChild(li);
};


    setInterval(() => {
        const now = new Date();
        const currentTime = now.toTimeString().slice(0,5);
        if(alarms.includes(currentTime)){
            alarmSound.play();
            alert("⏰ Alarm ringing!");
            alarms = alarms.filter((time) => time !== currentTime);
        }
    },1000);
}