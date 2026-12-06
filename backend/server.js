const express = require("express");
const cors = require("cors");
const mysql = require("mysql");

const app = express();
app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());

// --- MySQL pools ---
const poolUsers = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "junk1",
  connectionLimit: 10
});

// DELETE APPOINTMENT (composite key fallback)
app.delete("/appointment", (req, res) => {
  const { doctor_name, patient_email, date } = req.body || {};
  const normDate = toYYYYMMDD(date);
  if (!doctor_name || !patient_email || !normDate)
    return sendJsonError(res, 400, "doctor_name, patient_email and date required");
  const sql = "DELETE FROM appoint WHERE doctor_name=? AND patient_email=? AND date=?";
  poolAppointments.query(sql, [doctor_name, patient_email, normDate], (err, result) => {
    if (err) return sendJsonError(res, 500, "Error deleting appointment", { detail: err.sqlMessage || err.message });
    if (result.affectedRows === 0) return sendJsonError(res, 404, "Appointment not found to delete");
    res.json({ success: true, message: "Appointment deleted successfully" });
  });
});

// BULK DELETE APPOINTMENTS (querystring)
// Usage:
//   DELETE /appointments?doctor_name=Dr.%20Amulya    -> deletes only for that doctor
//   DELETE /appointments?all=true                    -> deletes ALL rows (dangerous)
app.delete("/appointments", (req, res) => {
  const { doctor_name, all } = req.query || {};
  if (doctor_name) {
    const sql = "DELETE FROM appoint WHERE doctor_name=?";
    return poolAppointments.query(sql, [doctor_name], (err, result) => {
      if (err) return sendJsonError(res, 500, "Error deleting appointments", { detail: err.sqlMessage || err.message });
      return res.json({ success: true, message: `Deleted ${result.affectedRows} appointments for ${doctor_name}` });
    });
  }
  if (String(all).toLowerCase() === "true") {
    const sql = "DELETE FROM appoint";
    return poolAppointments.query(sql, [], (err, result) => {
      if (err) return sendJsonError(res, 500, "Error deleting all appointments", { detail: err.sqlMessage || err.message });
      return res.json({ success: true, message: `Deleted ${result.affectedRows} appointments (ALL)` });
    });
  }
  return sendJsonError(res, 400, "Specify doctor_name or all=true to delete");
});

// DELETE APPOINTMENT BY COMPOSITE KEY (querystring variant to avoid DELETE body issues)
app.delete("/appointment/by-key", (req, res) => {
  const { doctor_name, patient_email, date } = req.query || {};
  const normDate = toYYYYMMDD(date);
  if (!doctor_name || !patient_email || !normDate)
    return sendJsonError(res, 400, "doctor_name, patient_email and date required");
  const sql = "DELETE FROM appoint WHERE doctor_name=? AND patient_email=? AND date=?";
  poolAppointments.query(sql, [doctor_name, patient_email, normDate], (err, result) => {
    if (err) return sendJsonError(res, 500, "Error deleting appointment", { detail: err.sqlMessage || err.message });
    if (result.affectedRows === 0) return sendJsonError(res, 404, "Appointment not found to delete");
    res.json({ success: true, message: "Appointment deleted successfully" });
  });
});

const poolLogins = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "junk2",
  connectionLimit: 10
});

const poolAppointments = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "junk5",
  connectionLimit: 10
});

// --- Helpers ---
function sendJsonError(res, status, message, extra) {
  return res.status(status).json({ success: false, message, ...extra });
}

// Date normalization: accept dd-mm-yyyy, yyyy-mm-dd, or ISO and return yyyy-mm-dd
function toYYYYMMDD(val) {
  if (!val) return null;
  const s = String(val);
  // already yyyy-mm-dd (or starts with)
  if (/^\d{4}-\d{2}-\d{2}/.test(s)) return s.slice(0, 10);
  // dd-mm-yyyy
  if (/^\d{2}-\d{2}-\d{4}$/.test(s)) {
    const [d, m, y] = s.split("-");
    return `${y}-${m}-${d}`;
  }
  // Try Date()
  const d = new Date(s);
  if (!isNaN(d)) return d.toISOString().slice(0, 10);
  return null;
}

// --- Routes ---

app.get("/", (req, res) => res.send("✅ Backend running"));

// REGISTER
app.post("/register", (req, res) => {
  const { username, email, password } = req.body;
  if (!username || !email || !password)
    return sendJsonError(res, 400, "username, email and password required");

  const sqlUsers = "INSERT INTO users (username, email, password) VALUES (?, ?, ?)";
  poolUsers.query(sqlUsers, [username, email, password], (err) => {
    if (err) return sendJsonError(res, 500, "Error inserting user", { detail: err.sqlMessage || err.message });

    // Also insert into logins
    const sqlLogins = "INSERT INTO logins (username, password) VALUES (?, ?)";
    poolLogins.query(sqlLogins, [username, password], (err2) => {
      if (err2) console.warn("⚠ Could not insert into logins:", err2.sqlMessage || err2.message);
      res.json({ success: true, message: "User registered successfully" });
    });
  });
});

// LOGIN
app.post("/login", (req, res) => {
  const { username, password } = req.body;
  if (!username || !password)
    return sendJsonError(res, 400, "username and password required");

  const sql = "SELECT * FROM logins WHERE username = ? AND password = ?";
  poolLogins.query(sql, [username, password], (err, results) => {
    if (err) return sendJsonError(res, 500, "Error checking login", { detail: err.sqlMessage || err.message });
    if (results.length > 0) return res.json({ success: true, message: "Login successful" });
    return sendJsonError(res, 401, "Invalid credentials");
  });
});

// CREATE APPOINTMENT
app.post("/appointment", (req, res) => {
  const { doctor_name, patient_name, patient_email, date, notes } = req.body;
  if (!doctor_name || !patient_name || !patient_email || !date)
    return sendJsonError(res, 400, "doctor_name, patient_name, patient_email, and date required");

  const normDate = toYYYYMMDD(date);
  if (!normDate) return sendJsonError(res, 400, "Invalid date format");

  const sql = "INSERT INTO appoint (doctor_name, patient_name, patient_email, date, notes) VALUES (?, ?, ?, ?, ?)";
  poolAppointments.query(sql, [doctor_name, patient_name, patient_email, normDate, notes], (err, result) => {
    if (err) return sendJsonError(res, 500, "Error booking appointment", { detail: err.sqlMessage || err.message });
    res.json({ success: true, message: "Appointment booked successfully", id: result.insertId });
  });
});

// GET ALL APPOINTMENTS
app.get("/appointments", (req, res) => {
  poolAppointments.query("SELECT * FROM appoint ORDER BY date DESC LIMIT 100", (err, rows) => {
    if (err) return sendJsonError(res, 500, "Error fetching appointments", { detail: err.sqlMessage || err.message });
    // ensure date is yyyy-mm-dd string
    const data = rows.map(r => ({
      ...r,
      date: toYYYYMMDD(r.date) || r.date
    }));
    res.json({ success: true, data });
  });
});

// UPDATE APPOINTMENT
app.put("/appointment/:id", (req, res) => {
  const { id } = req.params;
  const { doctor_name, patient_name, patient_email, date, notes } = req.body;
  const normDate = toYYYYMMDD(date);
  if (!normDate) return sendJsonError(res, 400, "Invalid date format");
  const sql = "UPDATE appoint SET doctor_name=?, patient_name=?, patient_email=?, date=?, notes=? WHERE id=?";
  poolAppointments.query(sql, [doctor_name, patient_name, patient_email, normDate, notes, id], (err) => {
    if (err) return sendJsonError(res, 500, "Error updating appointment", { detail: err.sqlMessage || err.message });
    res.json({ success: true, message: "Appointment updated successfully" });
  });
});

// UPDATE APPOINTMENT (composite key fallback)
app.put("/appointment", (req, res) => {
  const { original_doctor_name, original_patient_email, original_date, doctor_name, patient_name, patient_email, date, notes } = req.body;
  const origDate = toYYYYMMDD(original_date);
  const normDate = toYYYYMMDD(date);
  if (!original_doctor_name || !original_patient_email || !origDate)
    return sendJsonError(res, 400, "original_doctor_name, original_patient_email, original_date required");
  if (!doctor_name || !patient_name || !patient_email || !normDate)
    return sendJsonError(res, 400, "doctor_name, patient_name, patient_email and date required");
  const sql = "UPDATE appoint SET doctor_name=?, patient_name=?, patient_email=?, date=?, notes=? WHERE doctor_name=? AND patient_email=? AND date=?";
  poolAppointments.query(sql, [doctor_name, patient_name, patient_email, normDate, notes, original_doctor_name, original_patient_email, origDate], (err, result) => {
    if (err) return sendJsonError(res, 500, "Error updating appointment", { detail: err.sqlMessage || err.message });
    if (result.affectedRows === 0) return sendJsonError(res, 404, "Appointment not found to update");
    res.json({ success: true, message: "Appointment updated successfully" });
  });
});

// DELETE APPOINTMENT
app.delete("/appointment/:id", (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM appoint WHERE id=?";
  poolAppointments.query(sql, [id], (err) => {
    if (err) return sendJsonError(res, 500, "Error deleting appointment", { detail: err.sqlMessage || err.message });
    res.json({ success: true, message: "Appointment deleted successfully" });
  });
});

// --- Start server ---
const PORT = 8080;
app.listen(PORT, () => console.log(`🚀 Server listening on http://localhost:${PORT}`));
