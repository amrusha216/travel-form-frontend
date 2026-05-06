import { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    from: "",
    to: "",
    date: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSearch = () => {
    alert(
      `From: ${formData.from}
To: ${formData.to}
Date: ${formData.date}`
    );
  };

  return (
    <div className="container">
      <h1>Travel Search Form</h1>

      <div className="form-group">
        <label>From</label>
        <input
          type="text"
          name="from"
          placeholder="Enter departure city"
          value={formData.from}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label>To</label>
        <input
          type="text"
          name="to"
          placeholder="Enter destination city"
          value={formData.to}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label>Date</label>
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
        />
      </div>

      <button onClick={handleSearch}>Search</button>
    </div>
  );
}

export default App;