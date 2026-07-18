/* ==========================================
   NovaDesk v4
   notes.js
========================================== */

const notes=document.getElementById("notes");

if(notes){

    notes.value=localStorage.getItem("notes") || "";

    notes.addEventListener("input",()=>{

        localStorage.setItem(

            "notes",

            notes.value

        );

    });

}