import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3000;
const HOST = '0.0.0.0'; // Bind to all interfaces for Railway
const DATA_FILE = path.join(__dirname, 'rsvps.json');

// Middleware
app.use(express.json());
app.use(express.static(__dirname));

// Ensure data file exists and is valid JSON
if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, '[]');
} else {
  // Validate existing file content
  try {
    const content = fs.readFileSync(DATA_FILE, 'utf8');
    if (!content.trim()) {
      fs.writeFileSync(DATA_FILE, '[]');
    } else {
      JSON.parse(content); // Test parse
    }
  } catch (err) {
    console.error("rsvps.json was invalid, resetting to empty array.");
    fs.writeFileSync(DATA_FILE, '[]');
  }
}

// RSVP API Endpoint
app.post('/api/rsvp', (req, res) => {
  console.log(`[POST] /api/rsvp received:`, req.body);
  
  try {
    const newRsvp = req.body;
    
    if (!newRsvp.name || !newRsvp.attendance) {
      console.warn("Invalid RSVP data:", newRsvp);
      return res.status(400).json({ success: false, error: "Missing name or attendance" });
    }

    // Add server-side timestamp
    newRsvp.timestamp = new Date().toISOString();
    newRsvp.ip = req.ip || req.headers['x-forwarded-for'] || req.socket.remoteAddress;

    // Read, Update, Write with improved safety
    let data = [];
    try {
      const fileContent = fs.readFileSync(DATA_FILE, 'utf8');
      data = JSON.parse(fileContent || '[]');
    } catch (readError) {
      console.error("Error reading rsvps.json:", readError);
      data = []; // Fallback to empty array
    }

    data.push(newRsvp);
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));

    console.log(`Saved RSVP for: ${newRsvp.name}`);
    res.json({ success: true, message: "RSVP saved successfully" });
  } catch (error) {
    console.error("Critical error saving RSVP:", error);
    res.status(500).json({ success: false, error: "Internal server error" });
  }
});

// View RSVPs (Admin route)
app.get('/api/rsvp', (req, res) => {
    try {
        const data = fs.readFileSync(DATA_FILE, 'utf8');
        res.header("Content-Type", 'application/json');
        res.send(data);
    } catch (e) {
        console.error("Error reading rsvps list:", e);
        res.json([]);
    }
});

// Catch-all route for SPA (Single Page Application)
// This must be after API routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`Server is running on http://${HOST}:${PORT}`);
});