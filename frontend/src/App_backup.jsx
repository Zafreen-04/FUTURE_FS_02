import { useState, useEffect } from "react";
import "./App.css";

function App() {

  // Form States

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [source, setSource] = useState("");
  const [notes, setNotes] = useState("");

  // Search State

  const [search, setSearch] = useState("");

  // Leads State with Local Storage

  const [leads, setLeads] = useState(() => {
    const savedLeads = localStorage.getItem("leads");

    return savedLeads ? JSON.parse(savedLeads) : [];
  });

  // Save Leads

  useEffect(() => {
    localStorage.setItem("leads", JSON.stringify(leads));
  }, [leads]);

  // Add Lead

  const handleAddLead = () => {

    if (!name || !email || !source || !notes) {
      alert("Please fill all fields");
      return;
    }

    const newLead = {
      id: Date.now(),
      name,
      email,
      source,
      notes,
      status: "New",
    };

    setLeads([...leads, newLead]);

    // Clear Form

    setName("");
    setEmail("");
    setSource("");
    setNotes("");
  };

  // Delete Lead

  const deleteLead = (id) => {
    const updatedLeads = leads.filter((lead) => lead.id !== id);

    setLeads(updatedLeads);
  };

  // Update Status

  const updateStatus = (id, newStatus) => {

    const updatedLeads = leads.map((lead) => {

      if (lead.id === id) {
        return { ...lead, status: newStatus };
      }

      return lead;
    });

    setLeads(updatedLeads);
  };

  return (
    <div>

      {/* Navbar */}

      <nav className="navbar">

        <h1 className="logo">CRM</h1>

        <ul className="nav-links">
          <li>Dashboard</li>
        </ul>

      </nav>

      {/* Hero Section */}

      <section className="hero">

        <h1>Client Lead Management System</h1>

        <p>
          Manage client leads, track status updates,
          and organize customer information easily.
        </p>

      </section>

      {/* Form Section */}

      <section className="form-section">

        <h2>Add New Lead</h2>

        <div className="lead-form">

          <input
            type="text"
            placeholder="Client Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Client Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="text"
            placeholder="Lead Source"
            value={source}
            onChange={(e) => setSource(e.target.value)}
          />

          <textarea
            placeholder="Notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          ></textarea>

          <button onClick={handleAddLead}>
            Add Lead
          </button>

        </div>

      </section>

      {/* Leads Section */}

      <section className="leads-section">

        <h2>Client Leads</h2>

        {/* Search Bar */}

        <input
          type="text"
          placeholder="Search Leads..."
          className="search-bar"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="leads-container">

          {leads
            .filter((lead) =>
              lead.name.toLowerCase().includes(search.toLowerCase()) ||
              lead.email.toLowerCase().includes(search.toLowerCase()) ||
              lead.source.toLowerCase().includes(search.toLowerCase())
            )
            .map((lead) => (

            <div className="lead-card" key={lead.id}>

              <h3>{lead.name}</h3>

              <p>
                <strong>Email:</strong> {lead.email}
              </p>

              <p>
                <strong>Source:</strong> {lead.source}
              </p>

              <p>
                <strong>Notes:</strong> {lead.notes}
              </p>

              {/* Status Dropdown */}

              <select
                className="status-select"
                value={lead.status}
                onChange={(e) =>
                  updateStatus(lead.id, e.target.value)
                }
              >

                <option>New</option>
                <option>Contacted</option>
                <option>Converted</option>

              </select>

              {/* Buttons */}

              <div className="button-group">

                <button
                  className={`status-button ${lead.status.toLowerCase()}`}
                >
                  {lead.status}
                </button>

                <button
                  className="delete-btn"
                  onClick={() => deleteLead(lead.id)}
                >
                  Delete
                </button>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* Footer */}

      <footer className="footer">

        <p>
          © 2026 Client Lead Management System 
        </p>

      </footer>

    </div>
  );
}

export default App;