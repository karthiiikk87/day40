import { useState } from "react";
import TextInput from "./TextInput";

function App() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [submittedData, setSubmittedData] = useState(null);

  // Handle input change
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Email validation
  const isEmailValid = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  // Form validation
  const isFormValid =
    form.name.trim() !== "" &&
    isEmailValid(form.email) &&
    form.password.trim() !== "";

  // Submit handler
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isFormValid) return;

    setSubmittedData(form);
  };

  // Clear form
  const handleClear = () => {
    setForm({
      name: "",
      email: "",
      password: "",
    });
    setSubmittedData(null);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Signup Form</h1>

      <form onSubmit={handleSubmit}>
        <TextInput
          label="Name"
          name="name"
          value={form.name}
          onChange={handleChange}
        />

        <TextInput
          label="Email"
          name="email"
          value={form.email}
          onChange={handleChange}
        />

        <TextInput
          label="Password"
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
        />

        <button
          type="submit"
          disabled={!isFormValid}
          style={{
            padding: "8px 12px",
            marginRight: "10px",
            cursor: isFormValid ? "pointer" : "not-allowed",
          }}
        >
          Submit
        </button>

        <button
          type="button"
          onClick={handleClear}
          style={{ padding: "8px 12px" }}
        >
          Clear
        </button>
      </form>

      {/* Preview Panel */}
      <div style={{ marginTop: "20px" }}>
        <h2>Preview</h2>

        {submittedData ? (
          <div>
            <p><b>Name:</b> {submittedData.name}</p>
            <p><b>Email:</b> {submittedData.email}</p>
            <p><b>Password:</b> {submittedData.password}</p>
          </div>
        ) : (
          <p>No data submitted yet</p>
        )}
      </div>
    </div>
  );
}

export default App;