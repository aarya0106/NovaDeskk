/* ==========================================
   NovaDesk v4
   tasks.js
========================================== */

const tasks=document.querySelectorAll(".task-list input");

tasks.forEach((task,index)=>{

    const saved=

    localStorage.getItem("task"+index);

    if(saved==="true")

        task.checked=true;

    task.addEventListener("change",()=>{

        localStorage.setItem(

            "task"+index,

            task.checked

        );

    });

});