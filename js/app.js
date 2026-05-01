const s = new Speedtest();

// Configure local server
s.setParameter("url_dl", "backend/garbage.php");
s.setParameter("url_ul", "backend/empty.php");
s.setParameter("url_ping", "backend/empty.php");
s.setParameter("getIp_url", "backend/getIP.php");

// UI Elements
const startBtn = document.getElementById('startBtn');
const btnLabel = document.getElementById('btnLabel');
const dlText = document.getElementById('dlText');
const ulText = document.getElementById('ulText');
const pingText = document.getElementById('pingText');
const ipInfo = document.getElementById('ipInfo');
const gaugeProgress = document.getElementById('gaugeProgress');

let isRunning = false;

// Max speed for gauge calculation (e.g., 100Mbps or 1000Mbps)
const GAUGE_MAX = 100; 

function updateGauge(val) {
    const circumference = 283;
    const offset = circumference - (val / GAUGE_MAX) * circumference;
    gaugeProgress.style.strokeDashoffset = Math.max(0, offset);
}

s.onUpdate = (data) => {
    // data.testState: 0=init, 1=dl, 2=ping, 3=ul, 4=fin, 5=abort
    
    dlText.innerText = data.dlStatus || '0.0';
    ulText.innerText = data.ulStatus || '0.0';
    pingText.innerText = (data.pingStatus || '0') + ' ms';
    
    if (data.testState === 1) { // Download
        updateGauge(parseFloat(data.dlStatus));
        btnLabel.innerText = "TESTING...";
    } else if (data.testState === 3) { // Upload
        updateGauge(parseFloat(data.ulStatus));
        btnLabel.innerText = "TESTING...";
    }
};

s.onEnd = (aborted) => {
    isRunning = false;
    btnLabel.innerText = "START";
    startBtn.classList.remove('opacity-50', 'cursor-not-allowed');
    if (!aborted) {
        // Reset gauge slowly or leave at last result
    }
};

// Start Test
startBtn.onclick = () => {
    if (isRunning) return;
    
    isRunning = true;
    startBtn.classList.add('opacity-50', 'cursor-not-allowed');
    
    // Fetch IP info first
    fetch('backend/getIP.php')
        .then(res => res.json())
        .then(data => {
            ipInfo.innerText = data.processedString;
            s.start();
        })
        .catch(() => {
            ipInfo.innerText = "Connection error. Retrying...";
            s.start();
        });
};
