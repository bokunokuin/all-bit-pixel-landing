import express from 'express';
import fs from 'node:fs/promises';
import cors from 'cors';
import path from 'node:path';

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(process.cwd(), 'data.json');

// Enable CORS for frontend connectivity
app.use(cors());
app.use(express.json());

// Serve static files from the current directory
app.use(express.static(process.cwd()));

// Root route: Serve the landing page
app.get('/', (req, res) => {
    res.sendFile(path.join(process.cwd(), 'all-bit-landing.html'));
});

// API Endpoint to handle form submissions
app.post('/api/join', async (req, res) => {
    try {
        const payload = req.body;
        
        // Basic server-side timestamping
        payload.id = Date.now().toString();
        payload.receivedAt = new Date().toISOString();

        // Read existing data or start fresh
        let data = [];
        try {
            const content = await fs.readFile(DATA_FILE, 'utf-8');
            data = JSON.parse(content);
        } catch (err) {
            // File doesn't exist yet, which is fine
        }

        // Append new entry
        data.push(payload);

        // Save back to JSON file
        await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2));

        console.log(`[Backend] New quest registered: ${payload.name} (${payload.email})`);
        res.status(200).json({ success: true, message: 'Quest log updated.' });
    } catch (error) {
        console.error('[Backend Error]', error);
        res.status(500).json({ success: false, message: 'System error during data synchronization.' });
    }
});

app.listen(PORT, () => {
    console.log(`========================================`);
    console.log(`All-Bit Backend Operational`);
    console.log(`Endpoint: http://localhost:${PORT}/api/join`);
    console.log(`Data Storage: ${DATA_FILE}`);
    console.log(`========================================`);
});
