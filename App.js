
import { useState } from 'react';

function App() {
  const [form, setForm] = useState({
    studentName: '',
    rollNumber: '',
    branch: '',
    eventName: '',
    email: ''
  });

  const [registrations, setRegistrations] = useState([]);
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.studentName || !form.rollNumber || !form.branch || !form.eventName || !form.email) {
      setMessage('Please fill in all fields.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setMessage('Please enter a valid email address.');
      return;
    }

    setRegistrations([...registrations, form]);
    setForm({
      studentName: '',
      rollNumber: '',
      branch: '',
      eventName: '',
      email: ''
    });
    setMessage('Registration successful!');
  };

  return (
    <main className="container">
      <h1>College Event Registration</h1>

      <h2>Event Registration Form</h2>

      <form onSubmit={handleSubmit}>
        <label>Student Name</label>
        <input name="studentName" value={form.studentName} onChange={handleChange} placeholder="Enter student name" />

        <label>Roll Number</label>
        <input name="rollNumber" value={form.rollNumber} onChange={handleChange} placeholder="Enter roll number" />

        <label>Branch</label>
        <select name="branch" value={form.branch} onChange={handleChange}>
          <option value="">Select branch</option>
          <option value="CSE">CSE</option>
          <option value="CSE (Data Science)">CSE (Data Science)</option>
          <option value="ECE">ECE</option>
          <option value="EEE">EEE</option>
          <option value="Mechanical">Mechanical</option>
          <option value="Civil">Civil</option>
        </select>

        <label>Event Name</label>
        <select name="eventName" value={form.eventName} onChange={handleChange}>
          <option value="">Select event</option>
          <option value="Tech Fest">Tech Fest</option>
          <option value="Cultural Fest">Cultural Fest</option>
          <option value="Sports Meet">Sports Meet</option>
        </select>

        <label>Email</label>
        <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Enter email" />

        {message && (
          <p className={message === 'Registration successful!' ? 'success' : 'error'}>
            {message}
          </p>
        )}

        <button type="submit">Register</button>
      </form>

      {registrations.length > 0 && (
        <>
          <h2>Registered Students</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Student Name</th>
                  <th>Roll Number</th>
                  <th>Branch</th>
                  <th>Event Name</th>
                  <th>Email</th>
                </tr>
              </thead>
              <tbody>
                {registrations.map((item, index) => (
                  <tr key={index}>
                    <td>{item.studentName}</td>
                    <td>{item.rollNumber}</td>
                    <td>{item.branch}</td>
                    <td>{item.eventName}</td>
                    <td>{item.email}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </main>
  );
}

export default App;
