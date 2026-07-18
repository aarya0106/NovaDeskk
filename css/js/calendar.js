/* ==========================================
   NovaDesk v4
   calendar.js
========================================== */

function updateCalendar(){

    const now = new Date();

    document.getElementById("dayNumber").textContent =
        now.getDate();

    document.getElementById("monthYear").textContent =
        now.toLocaleDateString([],{

            month:"long",

            year:"numeric"

        });

}

updateCalendar();