const si = require('systeminformation');

async function showSystemHealth() {
    console.log('Fetching system info...');
    try {
        const [cpu, load, mem, disks, battery, osInfo] = await Promise.all([
            si.cpu(),
            si.currentLoad(),
            si.mem(),
            si.fsSize(),
            si.battery(),
            si.osInfo()
        ]);
        console.log('System info fetched successfully!');

        console.log("========= SYSTEM HEALTH MONITOR =========");
        console.log(`OS          : ${osInfo.distro} ${osInfo.release}`);
        console.log(`CPU         : ${cpu.manufacturer} ${cpu.brand} (${cpu.speed} GHz)`);
        console.log(`CPU Usage   : ${load.currentLoad.toFixed(2)} %`);
        console.log(`CPU Cores   : ${cpu.cores}`);
        console.log(`RAM Total   : ${(mem.total / 1024 / 1024 / 1024).toFixed(2)} GB`);
        console.log(`RAM Used    : ${(mem.used / 1024 / 1024 / 1024).toFixed(2)} GB`);
        console.log(`RAM Free    : ${(mem.free / 1024 / 1024 / 1024).toFixed(2)} GB`);
        console.log("--------------------------------------------");

        disks.forEach((disk, index) => {
            console.log(`Disk ${index + 1} [${disk.fs}]`);
            console.log(`   Size      : ${(disk.size / 1024 / 1024 / 1024).toFixed(2)} GB`);
            console.log(`   Used      : ${(disk.used / 1024 / 1024 / 1024).toFixed(2)} GB`);
            console.log(`   Free      : ${(disk.available / 1024 / 1024 / 1024).toFixed(2)} GB`);
            console.log("--------------------------------------------");
        });

        if (battery.hasbattery) {
            console.log(`Battery     : ${battery.percent}% (${battery.ischarging ? 'Charging' : 'Discharging'})`);
            console.log(`Battery Health : ${battery.health ? battery.health + '%' : 'N/A'}`);
        } else {
            console.log('Battery     : No Battery Detected');
        }

        console.log("============================================\n");

    } catch (error) {
        console.error('Error retrieving system information:', error);
    }
}

showSystemHealth();
// Run every 2 seconds
//setInterval(showSystemHealth, 2000);  //ERROR fetching
