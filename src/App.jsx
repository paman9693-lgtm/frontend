import { useEffect, useState } from "react";
import axios from "axios";

const api = "http://localhost:3000/students";
const emptyInput = { rollno: "", name: "", city: "", fees: "" };

const getStudents = async () => {
  const response = await axios.get(api);
  return response.data;
};

function App() {
  const [input, setInput] = useState(emptyInput);
  const [students, setStudents] = useState([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const loadStudents = async () => {
    try {
      setStudents(await getStudents());
    } catch (requestError) {
      setError(`Could not load students: ${requestError.message}`);
    }
  };

  useEffect(() => {
    getStudents()
      .then(setStudents)
      .catch((requestError) => {
        setError(`Could not load students: ${requestError.message}`);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const handleInput = (event) => {
    const { name, value } = event.target;
    setInput((values) => ({ ...values, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");

    try {
      await axios.post(api, input);
      setInput(emptyInput);
      setMessage("Data successfully saved!");
      await loadStudents();
    } catch (requestError) {
      setError(`Could not save student: ${requestError.message}`);
    } finally {
      setSaving(false);
    }
  };

  return (
    <main>
      <h1>Application form</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Roll number
          <input
            type="text"
            name="rollno"
            value={input.rollno}
            onChange={handleInput}
            required
          />
        </label>
        <label>
          Name
          <input
            type="text"
            name="name"
            value={input.name}
            onChange={handleInput}
            required
          />
        </label>
        <label>
          City
          <input
            type="text"
            name="city"
            value={input.city}
            onChange={handleInput}
            required
          />
        </label>
        <label>
          Fees
          <input
            type="text"
            name="fees"
            value={input.fees}
            onChange={handleInput}
            required
          />
        </label>
        <button type="submit" disabled={saving}>
          {saving ? "Saving..." : "Save"}
        </button>
      </form>

      {message && <p role="status">{message}</p>}
      {error && <p role="alert">{error}</p>}

      <h2>Students</h2>
      {loading ? (
        <p>Loading students...</p>
      ) : students.length === 0 ? (
        <p>No students found.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Roll number</th>
              <th>Name</th>
              <th>City</th>
              <th>Fees</th>
              <th>Attendance</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student, index) => (
              <tr key={student.id ?? `${student.rollno}-${index}`}>
                <td>{student.rollno}</td>
                <td>{student.name}</td>
                <td>{student.city}</td>
                <td>{student.fees}</td>
                <td>{student.attendance ?? student.attendence ?? "Not provided"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </main>
  );
}

export default App;
