const express = require('express');
const os = require('os');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const INSTANCE_NAME = process.env.INSTANCE_NAME || os.hostname();

// Counter for requests served by this instance
let requestCount = 0;

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// API endpoint to get system info and serving instance details
app.get('/api/info', (req, res) => {
    requestCount++;
    
    // Simulate some CPU load variation
    const cpuLoad = (Math.random() * 25 + 5).toFixed(1); // 5% to 30%
    const totalMem = os.totalmem();
    const freeMem = os.freemem();
    const usedMem = totalMem - freeMem;

    res.json({
        instanceName: INSTANCE_NAME,
        hostname: os.hostname(),
        platform: os.platform(),
        arch: os.arch(),
        uptime: os.uptime(),
        cpuLoad: cpuLoad,
        memoryUsage: {
            used: (usedMem / 1024 / 1024).toFixed(0),
            total: (totalMem / 1024 / 1024).toFixed(0),
            percentage: ((usedMem / totalMem) * 100).toFixed(1)
        },
        requestCount: requestCount
    });
});

app.listen(PORT, () => {
    console.log(`[${INSTANCE_NAME}] running on port ${PORT}`);
});
