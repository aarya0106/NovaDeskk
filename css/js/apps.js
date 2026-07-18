/* ==========================================
   NovaDesk v4
   apps.js
========================================== */

function launcher(id,app){

    const btn=document.getElementById(id);

    if(!btn) return;

    btn.addEventListener("click",()=>{

        window.electronAPI.launchApp(app);

    });

}

launcher("vscodeBtn","vscode");

launcher("chromeBtn","chrome");

launcher("explorerBtn","explorer");

launcher("terminalBtn","terminal");

launcher("chatgptBtn","chatgpt");

launcher("githubBtn","github");