/* ==========================================
   NovaDesk v4
   main.js
========================================== */

const { app, BrowserWindow, ipcMain, shell } = require("electron");
const path = require("path");
const { exec } = require("child_process");
const si = require("systeminformation");

let win;

// ==========================================
// CREATE WINDOW
// ==========================================

function createWindow() {

    win = new BrowserWindow({

        width: 1450,
        height: 900,

        minWidth: 1200,
        minHeight: 700,

        title: "NovaDesk",

        autoHideMenuBar: true,

        backgroundColor: "#0b1220",

        show: false,

        webPreferences: {

            preload: path.join(__dirname, "preload.js"),

            contextIsolation: true,

            nodeIntegration: false

        }

    });

    win.loadFile("index.html");

    win.once("ready-to-show", () => {

        win.show();

    });

}

// ==========================================
// APP READY
// ==========================================

app.whenReady().then(() => {

    createWindow();

    app.on("activate", () => {

        if (BrowserWindow.getAllWindows().length === 0) {

            createWindow();

        }

    });

});

// ==========================================
// SYSTEM INFORMATION
// ==========================================

ipcMain.handle("get-system-info", async () => {

    try {

        const load = await si.currentLoad();

        const mem = await si.mem();

        const battery = await si.battery();

        return {

            cpu: Math.round(load.currentLoad),

            ram: Math.round(

                ((mem.total - mem.available) / mem.total) * 100

            ),

            battery: battery.hasBattery
                ? Math.round(battery.percent)
                : "N/A"

        };

    }

    catch (err) {

        console.log(err);

        return {

            cpu: 0,

            ram: 0,

            battery: "N/A"

        };

    }

});

// ==========================================
// APP LAUNCHER
// ==========================================

ipcMain.on("launch-app", (event, appName) => {

    switch (appName) {

        case "vscode":

            exec("code");

            break;

        case "chrome":

            exec("start chrome");

            break;

        case "explorer":

            exec("explorer");

            break;

        case "terminal":

            exec("start cmd");

            break;

        case "chatgpt":

            shell.openExternal("https://chatgpt.com");

            break;

        case "github":

            shell.openExternal("https://github.com");

            break;

        default:

            console.log("Unknown app:", appName);

    }

});

// ==========================================
// WINDOW CONTROLS
// ==========================================

ipcMain.on("minimize-window", () => {

    if (win) {

        win.minimize();

    }

});

ipcMain.on("maximize-window", () => {

    if (!win) return;

    if (win.isMaximized()) {

        win.unmaximize();

    }

    else {

        win.maximize();

    }

});

ipcMain.on("close-window", () => {

    if (win) {

        win.close();

    }

});

// ==========================================
// CLOSE APP
// ==========================================

app.on("window-all-closed", () => {

    if (process.platform !== "darwin") {

        app.quit();

    }

});