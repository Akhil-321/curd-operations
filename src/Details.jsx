import { useState } from "react";

function Details() {
  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    city: "",
  });
  const [records, setRecords] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!data.firstName || !data.lastName || !data.city) {
      alert("Please fill all fields");
      return;
    }

    if (editIndex !== null) {
      const updatedRecords = [...records];
      updatedRecords[editIndex] = data;
      setRecords(updatedRecords);
      setEditIndex(null);
    } else {
      setRecords([...records, data]);
    }
    setData({ firstName: "", lastName: "", city: "" });
  };

  const handleEdit = (index) => {
    setData(records[index]);
    setEditIndex(index);
  };
  const handleDelete = (index) => {
    const filtered = records.filter((_, i) => i !== index);
    setRecords(filtered);
  };

  return (
    <div>
      <center>
        <form onSubmit={handleSubmit}>
          <div>
            <label>
              First Name:
              <input
                type="text"
                name="firstName"
                value={data.firstName}
                onChange={handleChange}
              />
            </label>
          </div>
          <div>
            <label>
              Last Name:
              <input
                type="text"
                name="lastName"
                value={data.lastName}
                onChange={handleChange}
              />
            </label>
          </div>
          <div>
            <label>
              City:
              <input
                type="text"
                name="city"
                value={data.city}
                onChange={handleChange}
              />
            </label>
          </div>
          <br />
          <button type="submit">
            {editIndex !== null ? "Update" : "Submit"}
          </button>
        </form>
        <br />
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>First Name</th>
              <th>Last Name</th>
              <th>City</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {records.map((item, index) => (
              <tr key={index}>
                <td>{item.firstName}</td>
                <td>{item.lastName}</td>
                <td>{item.city}</td>
                <td>
                  <button onClick={() => handleEdit(index)}>Edit</button>
                  <button onClick={() => handleDelete(index)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </center>
    </div>
  );
}

export default Details;
