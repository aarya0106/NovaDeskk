/* ==========================================
   NovaDesk v4
   renderer.js
========================================== */

// =======================
// CLOCK
// =======================

function updateClock(){

    const now=new Date();

    document.querySelector(".time").textContent=

    now.toLocaleTimeString([],{

        hour:"2-digit",

        minute:"2-digit",

        second:"2-digit"

    });

    document.querySelector(".date").textContent=

    now.toLocaleDateString([],{

        weekday:"long",

        day:"numeric",

        month:"long",

        year:"numeric"

    });

}

updateClock();

setInterval(updateClock,1000);

// =======================
// SIDEBAR
// =======================

const menuBtn=document.getElementById("menuBtn");

const sidebar=document.querySelector(".sidebar");

const main=document.querySelector(".main-content");

menuBtn.addEventListener("click",()=>{

    sidebar.classList.toggle("collapsed");

    main.classList.toggle("expanded");

});