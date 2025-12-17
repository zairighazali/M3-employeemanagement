import { useState, useEffect } from "react";

export default function AddEmployee() {
  const API_URL = "https://employees-three.vercel.app/employees";

  const [employees, setEmployees] = useState([]);
  const [name, setName] = useState("");
  const [position, setPosition] = useState("");
  const [department, setDepartment] = useState("");
  const [yearsAtCompany, setYearsAtCompany] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setEmployees(data);
    } catch {
      setErrorMessage("Error fetching employees");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !position || !department || !yearsAtCompany) {
      setErrorMessage("All fields are required");
      return;
    }

    const newEmployee = {
      name,
      position,
      department,
      yearsAtCompany: Number(yearsAtCompany),
    };

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newEmployee),
      });

      if (!res.ok) throw new Error();

      const addedEmployee = await res.json();

      setEmployees([...employees, addedEmployee]);

      setName("");
      setPosition("");
      setDepartment("");
      setYearsAtCompany("");
      setErrorMessage("");
    } catch {
      setErrorMessage("Error adding employee");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <br />
        <input
          type="text"
          placeholder="Position"
          value={position}
          onChange={(e) => setPosition(e.target.value)}
        />
        <br />
        <input
          type="text"
          placeholder="Department"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        />
        <br />
        <input
          type="number"
          placeholder="Years at Company"
          value={yearsAtCompany}
          onChange={(e) => setYearsAtCompany(e.target.value)}
        />
        <br />
        <button type="submit">Add Employee</button>
      </form>

      {errorMessage && <p>{errorMessage}</p>}

      <h2>Current Employees</h2>
      <ul>
        {employees.map((e) => (
          <li key={e.id}>
            {e.name} - {e.position} ({e.department}) - {e.yearsAtCompany} yrs
          </li>
        ))}
      </ul>
    </div>
  );
}
