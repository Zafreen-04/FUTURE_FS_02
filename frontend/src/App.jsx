import { useState, useEffect } from "react";
import "./App.css";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid
} from "recharts";

function App() {

  // Form States

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [source, setSource] = useState("");
  const [priority, setPriority] = useState("Low");
  const [notes, setNotes] = useState("");
  // Search State

  const [search, setSearch] = useState("");
  const [activePage, setActivePage] = useState("dashboard");
  // Leads State with Local Storage

  const [leads, setLeads] = useState(() => {
    const savedLeads = localStorage.getItem("leads");
    
    return savedLeads ? JSON.parse(savedLeads) : [];
  });

  // Save Leads

  useEffect(() => {
    localStorage.setItem("leads", JSON.stringify(leads));
  }, [leads]);
  const totalLeads = leads.length;

  const newLeads = leads.filter(
   (lead) => lead.status === "New"
  ).length;

  const contactedLeads = leads.filter(
   (lead) => lead.status === "Contacted"
  ).length;

  const convertedLeads = leads.filter(
   (lead) => lead.status === "Converted"
  ).length;
  const pieData = [
  { name: "New", value: newLeads },
  { name: "Contacted", value: contactedLeads },
  { name: "Converted", value: convertedLeads },
];

const COLORS = ["#0088FE", "#FFBB28", "#00C49F"];
  // Add Lead

  const handleAddLead = () => {

    if (!name || !email || !phone || !source || !priority || !notes) {
    alert("Please fill all fields");
    return;
  }

  // Email validation

  if (
    !email.endsWith("@gmail.com") &&
    !email.endsWith("@edu.in")
  ) {
    alert("Email must end with @gmail.com or @edu.in");
    return;
  }

  // Phone validation

  if (!/^\d{10}$/.test(phone)) {
    alert("Phone number must contain exactly 10 digits");
    return;
  }

  const newLead = {
   id: Date.now(),
   name,
   email,
   phone,
   company,
   source,
   priority,
   notes,
   status: "New",
   createdAt: new Date().toLocaleDateString(),
  };

    setLeads([...leads, newLead]);

    // Clear Form

   setName("");
   setEmail("");
   setPhone("");
   setCompany("");
   setSource("");
   setPriority("Low");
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
         <li onClick={() => setActivePage("dashboard")}>
           Dashboard
          </li>
          <li onClick={() => setActivePage("leads")}>
            All Leads
          </li>

          <li onClick={() => setActivePage("addlead")}>
            Add Lead
          </li>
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
      {activePage === "dashboard" && (
      <section className="dashboard-section">
        <h2>Dashboard</h2>

        <div className="dashboard-cards">

         <div className="dashboard-card total-card">
           <h3>Total Leads</h3>
           <p>{totalLeads}</p>
          </div>

          <div className="dashboard-card new-card">
            <h3>New Leads</h3>
            <p>{newLeads}</p>
          </div>

          <div className="dashboard-card contacted-card">
            <h3>Contacted</h3>
            <p>{contactedLeads}</p>
          </div>

          <div className="dashboard-card converted-card">
            <h3>Converted</h3>
            <p>{convertedLeads}</p>
          </div>

          <div style={{ marginTop: "40px" }}>
            <PieChart width={400} height={300}>
             <Pie
               data={pieData}
               cx="50%"
               cy="50%"
               outerRadius={100}
               dataKey="value"
               label
              >
             {pieData.map((entry, index) => (
             <Cell
               key={index}
               fill={COLORS[index % COLORS.length]}
              />
            ))}
         </Pie>
        <Tooltip />
      <Legend />
    </PieChart>
  </div>

<div style={{ marginTop: "40px" }}>
  <BarChart
    width={600}
    height={300}
    data={pieData}
  >
    <CartesianGrid strokeDasharray="3 3" />
    <XAxis dataKey="name" />
    <YAxis />
    <Tooltip />
    <Legend />
    <Bar dataKey="value" fill="#3b82f6" />
  </BarChart>
</div>
        </div>
     </section>
      )}

      {/* Form Section */}

      {activePage === "addlead" && (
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
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          <input
            type="text"
            placeholder="Company Name"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />

          <input
            type="text"
            placeholder="Lead Source"
            value={source}
            onChange={(e) => setSource(e.target.value)}
          />

          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>

          <textarea
            placeholder="Notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}>

          </textarea>

          <button onClick={handleAddLead}>
            Add Lead
          </button>

        </div>

      </section>
      )}

      {/* Leads Section */}

      {activePage === "leads" && (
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
                <strong>Phone:</strong> {lead.phone}
              </p>
              

              <p>
                <strong>Source:</strong> {lead.source}
              </p>
               <p>
                <strong>Priority:</strong> {lead.priority}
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
      )}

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