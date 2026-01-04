setInterval(function () {
    let hours = document.querySelector('.hours');

    let minits = document.querySelector('.minits');

    let sec = document.querySelector('.sec');

    let currentDay = document.querySelector('.currentday');

    let gthour = new Date().getHours(); hours.innerHTML = `${gthour}: `;

    let gtminit = new Date().getMinutes(); minits.innerHTML = ` ${gtminit}: `;

    let gtces = new Date().getSeconds(); sec.innerHTML = ` ${gtces} `;



    let gtDay = new Date().getDay();
    if (gtDay == 0) {
        currentDay.innerHTML = `Sunday`
        return;
    }
    else if (gtDay == 1) {
        currentDay.innerHTML = `Monday`
        return;
    }
    else if (gtDay == 2) {
        currentDay.innerHTML = `Tuesday`
        return;
    }
    else if (gtDay == 3) {
        currentDay.innerHTML = `Wednesday`
        return;
    }
    else if (gtDay == 4) {
        currentDay.innerHTML = `Thursday`
        return;
    }
    else if (gtDay == 5) {
        currentDay.innerHTML = `Friday`
        return;
    }
    else if (gtDay == 6) {
        currentDay.innerHTML = `Saturday`
        return;
    }


}, 1000);

setInterval(function () {
    let currentDate = document.querySelector('.currentDate');
    let currentMonth = document.querySelector('.currentMonth');
    let currentYear = document.querySelector('.currentYear');

    let gtDate = new Date().getDate();
    currentDate.innerHTML = '';
    currentDate.innerHTML = `${gtDate }/ `;

    let gtmonth = new Date().getMonth();
    currentMonth.innerHTML = '';
    currentMonth.innerHTML = `${gtmonth + 1 }/ `;

    let gtyear = new Date().getFullYear();
    currentYear.innerHTML = '';
    currentYear.innerHTML = `${gtyear } `
},1000)
