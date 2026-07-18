/* ==========================================
   NovaDesk v4
   system.js
========================================== */

async function updateSystem() {

    try {

        const info = await window.electronAPI.getSystemInfo();

        document.getElementById("cpu").textContent =
            info.cpu + "%";

        document.getElementById("ram").textContent =
            info.ram + "%";

        document.getElementById("battery").textContent =
            info.battery === "N/A"
                ? "N/A"
                : info.battery + "%";

    }

    catch (err) {

        console.log(err);

    }

}

updateSystem();

setInterval(updateSystem,3000);
