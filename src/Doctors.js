import React, { useState, useEffect, useRef } from "react";
import "./Doctors.css";

function Doctors() {
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [formData, setFormData] = useState({ id: null, patient_name: "", patient_email: "", date: "", notes: "", _orig: null });
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);
  const modalRef = useRef(null);

  const doctors = [
    { emoji: "👨‍⚕", name: "Dr. Saiteja", specialty: "Pediatric Nutritionist", email: "saiteja@example.com", phone: "+1 123-456-7890" },
    { emoji: "👩‍⚕", name: "Dr. Amulya", specialty: "Child Dietitian", email: "amulya@example.com", phone: "+1 234-567-8901" },
    { emoji: "👨‍⚕", name: "Dr. Tanish", specialty: "Family Physician", email: "tanish@example.com", phone: "+1 345-678-9012" },
    { emoji: "👩‍⚕", name: "Dr. Keshwi", specialty: "Child Psychologist", email: "keshwi@example.com", phone: "+1 456-789-0123" },
    { emoji: "👨‍⚕", name: "Dr. Midhun", specialty: "Pediatrician", email: "midun@example.com", phone: "+1 567-890-1234" },
    { emoji: "👩‍⚕", name: "Dr. Loukya", specialty: "Nutrition Consultant", email: "louky@example.com", phone: "+1 678-901-2345" }
  ];

  // fetch all appointments
  const fetchAppointments = async () => {
    try {
      setLoading(true);
      const res = await fetch("http://localhost:8080/appointments");
      const json = await res.json();
      if (json.success) setAppointments(json.data);
      else setAppointments([]);
    } catch (err) {
      console.error("Fetch appointments failed:", err);
      setAppointments([]);
    } finally {
      setLoading(false);
    }
  };

  // Clear all appointments for the selected doctor
  const handleClearDoctor = async () => {
    if (!selectedDoctor) return;
    if (!window.confirm(`Delete ALL appointments for ${selectedDoctor.name}?`)) return;
    try {
      const qs = new URLSearchParams({ doctor_name: selectedDoctor.name }).toString();
      const res = await fetch(`http://localhost:8080/appointments?${qs}`, { method: "DELETE" });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message || "Bulk delete failed");
      setAppointments(prev => prev.filter(a => a.doctor_name !== selectedDoctor.name));
      alert("🗑 " + json.message);
    } catch (err) {
      console.error(err);
      alert("❌ " + (err.message || "Failed to bulk delete"));
    }
  };

  // Clear ALL appointments
  const handleClearAll = async () => {
    if (!window.confirm("Delete ALL appointments? This cannot be undone.")) return;
    try {
      const res = await fetch("http://localhost:8080/appointments?all=true", { method: "DELETE" });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message || "Bulk delete failed");
      setAppointments([]);
      alert("🗑 " + json.message);
    } catch (err) {
      console.error(err);
      alert("❌ " + (err.message || "Failed to bulk delete"));
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  // Convert yyyy-mm-dd (or ISO) to dd-mm-yyyy for display
  const formatDateForDisplay = (isoDate) => {
    if (!isoDate) return "";
    const s = String(isoDate).slice(0, 10); // handles ISO like 2025-09-07T...
    const [y, m, d] = s.split("-");
    return `${d}-${m}-${y}`;
  };

  // Normalize date to yyyy-mm-dd for HTML date input
  const toInputDate = (val) => {
    if (!val) return "";
    const s = String(val);
    // if already yyyy-mm-dd
    if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
    // if dd-mm-yyyy
    if (/^\d{2}-\d{2}-\d{4}$/.test(s)) {
      const [d, m, y] = s.split("-");
      return `${y}-${m}-${d}`;
    }
    // if ISO string
    if (/^\d{4}-\d{2}-\d{2}T/.test(s)) return s.slice(0, 10);
    return "";
  };

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  // Submit (create or update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedDoctor) {
      alert("Please select a doctor first.");
      return;
    }
    if (!formData.patient_name || !formData.patient_email || !formData.date) {
      alert("Please fill name, email, and date.");
      return;
    }

    const payload = {
      doctor_name: selectedDoctor.name,
      patient_name: formData.patient_name,
      patient_email: formData.patient_email,
      date: formData.date, // already in yyyy-mm-dd for DB
      notes: formData.notes
    };

    try {
      let res, json;
      if (formData.id) {
        // UPDATE with ID, fallback to composite if it fails
        try {
          res = await fetch(`http://localhost:8080/appointment/${formData.id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          });
          json = await res.json();
          if (!res.ok) throw new Error(json.message || "Update failed");

          setAppointments(prev => prev.map(a => (a.id === Number(formData.id) ? { ...a, ...payload, id: Number(formData.id) } : a)));
          alert("✅ " + json.message);
          setFormData({ id: null, patient_name: "", patient_email: "", date: "", notes: "", _orig: null });
        } catch (e) {
          if (formData._orig) {
            res = await fetch("http://localhost:8080/appointment", {
              method: "PUT",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                original_doctor_name: formData._orig.doctor_name,
                original_patient_email: formData._orig.patient_email,
                original_date: formData._orig.date,
                ...payload
              })
            });
            json = await res.json();
            if (!res.ok) throw new Error(json.message || "Update failed");
            setAppointments(prev => prev.map(a => {
              const keyMatch = a.doctor_name === formData._orig.doctor_name && a.patient_email === formData._orig.patient_email && toInputDate(a.date) === toInputDate(formData._orig.date);
              return keyMatch ? { ...a, ...payload } : a;
            }));
            alert("✅ " + json.message);
            setFormData({ id: null, patient_name: "", patient_email: "", date: "", notes: "", _orig: null });
          } else {
            throw e;
          }
        }
      } else {
        // UPDATE via composite key if editing but id missing
        if (formData._orig) {
          res = await fetch("http://localhost:8080/appointment", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              original_doctor_name: formData._orig.doctor_name,
              original_patient_email: formData._orig.patient_email,
              original_date: formData._orig.date,
              ...payload
            })
          });
          json = await res.json();
          if (!res.ok) throw new Error(json.message || "Update failed");
          setAppointments(prev => prev.map(a => {
            const keyMatch = a.doctor_name === formData._orig.doctor_name && a.patient_email === formData._orig.patient_email && toInputDate(a.date) === toInputDate(formData._orig.date);
            return keyMatch ? { ...a, ...payload } : a;
          }));
          alert("✅ " + json.message);
          setFormData({ id: null, patient_name: "", patient_email: "", date: "", notes: "", _orig: null });
        } else {
          // CREATE
          res = await fetch("http://localhost:8080/appointment", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          });
          json = await res.json();
          if (!res.ok) throw new Error(json.message || "Create failed");

          const newAppt = { id: json.id, ...payload };
          setAppointments(prev => [newAppt, ...prev]);
          alert("✅ " + json.message);
          setFormData({ id: null, patient_name: "", patient_email: "", date: "", notes: "", _orig: null });
        }
      }
    } catch (err) {
      console.error(err);
      alert("❌ " + (err.message || "Failed to save appointment"));
    }
  };

  // Edit appointment
  const handleEdit = (appt) => {
    const doctor = doctors.find(d => d.name === appt.doctor_name) || { name: appt.doctor_name };
    setSelectedDoctor(doctor);
    setFormData({
      id: appt.id ?? null,
      patient_name: appt.patient_name,
      patient_email: appt.patient_email,
      date: toInputDate(appt.date),
      notes: appt.notes || "",
      _orig: { doctor_name: appt.doctor_name, patient_email: appt.patient_email, date: toInputDate(appt.date) }
    });
    if (modalRef.current) modalRef.current.scrollTop = 0;
  };

  // Delete appointment
  const handleDelete = async (id, appt) => {
    if (!window.confirm("Delete this appointment?")) return;
    try {
      let res, json;
      if (id) {
        try {
          res = await fetch(`http://localhost:8080/appointment/${id}`, { method: "DELETE" });
          json = await res.json();
          if (!res.ok) throw new Error(json.message || "Delete failed");
          setAppointments(prev => prev.filter(a => a.id !== Number(id)));
        } catch (e) {
          // fallback to composite
          res = await fetch("http://localhost:8080/appointment", {
            method: "DELETE",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ doctor_name: appt.doctor_name, patient_email: appt.patient_email, date: toInputDate(appt.date) })
          });
          json = await res.json();
          if (!res.ok) throw new Error(json.message || "Delete failed");
          setAppointments(prev => prev.filter(a => !(a.doctor_name === appt.doctor_name && a.patient_email === appt.patient_email && toInputDate(a.date) === toInputDate(appt.date))));
        }
      } else {
        const qs = new URLSearchParams({
          doctor_name: appt.doctor_name,
          patient_email: appt.patient_email,
          date: toInputDate(appt.date)
        }).toString();
        res = await fetch(`http://localhost:8080/appointment/by-key?${qs}`, { method: "DELETE" });
        json = await res.json();
        if (!res.ok) throw new Error(json.message || "Delete failed");
        setAppointments(prev => prev.filter(a => !(a.doctor_name === appt.doctor_name && a.patient_email === appt.patient_email && toInputDate(a.date) === toInputDate(appt.date))));
      }
      alert("🗑 " + json.message);
      if (formData.id && id && formData.id === Number(id)) setFormData({ id: null, patient_name: "", patient_email: "", date: "", notes: "", _orig: null });
    } catch (err) {
      console.error(err);
      alert("❌ " + (err.message || "Failed to delete"));
    }
  };

  return (
    <div className="doctors-page">
      <h1 className="main-heading">Doctors List</h1>

      <div className="doctors-container">
        {doctors.map((doctor, idx) => (
          <div className="doctor-card" key={idx}>
            <div className="doctor-emoji">{doctor.emoji}</div>
            <h2>{doctor.name}</h2>
            <p><strong>Specialty:</strong> {doctor.specialty}</p>
            <p><strong>Email:</strong> {doctor.email}</p>
            <p><strong>Phone:</strong> {doctor.phone}</p>
            <button
              className="contact-button"
              onClick={() => {
                setSelectedDoctor(doctor);
                setFormData({ id: null, patient_name: "", patient_email: "", date: "", notes: "" });
              }}
            >
              Book Appointment
            </button>
          </div>
        ))}
      </div>

      {selectedDoctor && (
        <div className="appointment-overlay" onClick={(e) => { if (e.target === e.currentTarget) setSelectedDoctor(null); }}>
          <div className="appointment-content" ref={modalRef}>
            <div className="appointment-header">
              <h2>{formData.id ? "Edit" : "Book"} Appointment with {selectedDoctor.name}</h2>
            </div>

            <div className="appointment-form-container">
              <form className="appointment-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Doctor Name:</label>
                  <input className="form-control" type="text" value={selectedDoctor.name} readOnly />
                </div>

                <div className="form-group">
                  <label>Your Name:</label>
                  <input className="form-control" type="text" name="patient_name" value={formData.patient_name} onChange={handleChange} required />
                </div>

                <div className="form-group">
                  <label>Your Email:</label>
                  <input className="form-control" type="email" name="patient_email" value={formData.patient_email} onChange={handleChange} required />
                </div>

                <div className="form-group">
                  <label>Preferred Date:</label>
                  <input className="form-control" type="date" name="date" value={formData.date} onChange={handleChange} required />
                </div>

                <div className="form-group full-row">
                  <label>Notes:</label>
                  <textarea className="form-control" name="notes" value={formData.notes} onChange={handleChange} />
                </div>

                <div className="form-actions">
                  <button type="submit" className="btn-primary">{formData.id ? "Update" : "Submit"}</button>
                  <button
                    type="button"
                    className="btn-cancel"
                    onClick={() => {
                      setSelectedDoctor(null);
                      setFormData({ id: null, patient_name: "", patient_email: "", date: "", notes: "", _orig: null });
                    }}
                  >
                    Close
                  </button>
                  <button type="button" className="btn-refresh" onClick={fetchAppointments}>Refresh</button>
                  
                </div>
              </form>

              <div className="appointments-grid">
                <h2>Appointments</h2>
                {loading ? <p>Loading...</p> : (
                  <table>
                    <thead>
                      <tr>
                        <th>Doctor</th>
                        <th>Patient</th>
                        <th>Email</th>
                        <th>Date</th>
                        <th>Notes</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {appointments.length === 0 ? (
                        <tr><td colSpan="6">No appointments found</td></tr>
                      ) : (
                        appointments.map((appt) => (
                          <tr key={appt.id ?? `${appt.doctor_name}-${appt.patient_email}-${toInputDate(appt.date)}`}>
                            <td>{appt.doctor_name}</td>
                            <td>{appt.patient_name}</td>
                            <td>{appt.patient_email}</td>
                            <td>{formatDateForDisplay(appt.date)}</td>
                            <td>{appt.notes}</td>
                            <td>
                              <button className="btn-edit" onClick={() => handleEdit(appt)}>Edit</button>
                              <button className="btn-delete" onClick={() => handleDelete(appt.id, appt)}>Delete</button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Doctors;
