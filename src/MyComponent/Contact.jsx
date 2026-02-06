import React, { useState, useEffect } from "react";
import axios from "axios";

const Contact = () => {
  const [contacts, setContacts] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [editId, setEditId] = useState(null);
  const [errors, setErrors] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const token = localStorage.getItem("token");

  //  Get all contacts
  useEffect(() => {
    const fetchContacts = async () => {
      try {
        const response = await axios.get("http://localhost:5001/api/contacts", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setContacts(response.data);
      } catch (error) {
        console.error("Error fetching contacts:", error);
      }
    };
    if (token) fetchContacts();
  }, [token]);

  //  Add new contact
  const handleAdd = async (e) => {
    e.preventDefault();

    let newErrors = { name: "", email: "", phone: "" };
    let isValid = true;

    if (!name) {
      newErrors.name = "Name is required";
      isValid = false;
    }
    if (!email) {
      newErrors.email = "Email is required";
      isValid = false;
    }
    if (!phone) {
      newErrors.phone = "Number is required";
      isValid = false;
    }

    setErrors(newErrors);

    if (!isValid) return;
    console.log("Contact Added:", { name, email, phone });

    try {
      const response = await axios.post(
        "http://localhost:5001/api/contacts",
        { name, email, phone },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setContacts([...contacts, response.data]);
      setName("");
      setEmail("");
      setPhone("");
    } catch (error) {
      console.error("Error adding contact:", error);
    }
  };

  // Delete contact
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5001/api/contacts/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setContacts(contacts.filter((contact) => contact._id !== id));
    } catch (error) {
      console.error("Error deleting contact:", error);
    }
  };

  //  Edit contact
  const handleEdit = (contact) => {
    setEditId(contact._id);
    setName(contact.name);
    setEmail(contact.email);
    setPhone(contact.phone);
  };

  //  Update contact
  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put(
        `http://localhost:5001/api/contacts/${editId}`,
        { name, email, phone },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      const updated = contacts.map((contact) =>
        contact._id === editId ? response.data : contact
      );
      setContacts(updated);
      setEditId(null);
      setName("");
      setEmail("");
      setPhone("");
    } catch (error) {
      console.error("Error updating contact:", error);
    }
  };

  return (
    <div className="contact-container">
      <h2>CONTACT MANAGER</h2>

      {/* Form Section */}
      <form
        onSubmit={editId ? handleUpdate : handleAdd}
        className="contact-form"
      >
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        {errors.name && <p className="error-text">{errors.name}</p>}

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        {errors.email && <p className="error-text">{errors.email}</p>}

        <input
          type="text"
          placeholder="Enter Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
        {errors.phone && <p className="error-text">{errors.phone}</p>}

        <button type="submit">
          {editId ? "Update Contact" : "Add Contact"}
        </button>
      </form>

      {/*Contact List Section */}
      <div className="contact-list">
        {contacts.length === 0 ? (
          <p>No contacts yet...</p>
        ) : (
          contacts.map((contact) => (
            <div key={contact._id} className="contact-item">
              <div className="contact-info">
                <p>
                  <strong>{contact.name}</strong>
                </p>
                <p>{contact.email}</p>
                <p>{contact.phone}</p>
              </div>
              <div className="actions">
                <button onClick={() => handleEdit(contact)}>Edit</button>
                <button onClick={() => handleDelete(contact._id)}>
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Contact;
