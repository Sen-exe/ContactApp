import React, { useEffect, useState } from "react";
import axios from "axios";
import Spinner from "../Spinner";

const AddEditModal = ({ onClose, refreshBooks, book, onSuccess }) => {
  const [name, setName] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [email, setEmail] = useState("");
  // const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (book) {
      setName(book.name || "");
      setContactNumber(book.number || "");
      setEmail(book.email || "");
    }
  }, [book]);

  const formatContactNumber = (value) => {
    const digits = value.replace(/\D/g, "").slice(0, 11);
    const parts = [];
    if (digits.length > 0) parts.push(digits.slice(0, 4));
    if (digits.length > 4) parts.push(digits.slice(4, 7));
    if (digits.length > 7) parts.push(digits.slice(7, 9));
    if (digits.length > 9) parts.push(digits.slice(9, 11));
    return parts.join("-");
  };

  const validateField = (field, value) => {
    let error = "";

    if (field === "name") {
      if (!value.trim()) error = "Name is required";
    }

    if (field === "contactNumber") {
      const digitsOnly = value.replace(/\D/g, "");
      if (!value) error = "Contact number is required";
      else if (digitsOnly.length !== 11)
        error = "Contact number must be 11 digits";
    }

    if (field === "email") {
      if (!value.trim()) error = "Email is required";
      else if (!/^\S+@\S+\.\S+$/.test(value))
        error = "Invalid email format";
    }

    setErrors((prev) => ({ ...prev, [field]: error }));
  };

  const validateAll = () => {
    validateField("name", name);
    validateField("contactNumber", contactNumber);
    validateField("email", email);

    return (
      name.trim() &&
      contactNumber.replace(/\D/g, "").length === 11 &&
      /^\S+@\S+\.\S+$/.test(email)
    );
  };

  const handleSave = async () => {
    if (!validateAll()) return;

    const data = {
      name: name.trim(),
      number: contactNumber.trim(),
      email: email.trim(),
    };

    try {
      setLoading(true);

      if (book) {
        await axios.put(`http://localhost:5000/books/${book._id}`, data);
        onSuccess && onSuccess("update");
      } else {
        await axios.post("http://localhost:5000/books", data);
        onSuccess && onSuccess("add");
      }

      refreshBooks();
      onClose();
    } catch (error) {
      console.error(error.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  const isFormValid =
    name.trim() &&
    contactNumber.replace(/\D/g, "").length === 11 &&
    /^\S+@\S+\.\S+$/.test(email) &&
    Object.values(errors).every((e) => !e);

  return (
    <div
      className="fixed inset-0 bg-black/20 z-50 flex justify-center items-center"
    >
      <div
        className="w-[500px] max-w-full bg-white rounded-xl p-6 relative shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        {/* {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/60 rounded-xl z-10">
            <Spinner />
          </div>
        )} */}

        <h2 className="text-2xl font-bold mb-4">
          {book ? "Edit Contact" : "Add New Contact"}
        </h2>

        <div className="flex flex-col gap-4">
          <div>
            <label className="block text-gray-500">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                validateField("name", e.target.value);
              }}
              className="border rounded px-4 py-2 w-full"
              placeholder="Enter full name"
            />
            {errors.name && (
              <p className="text-red-500 text-sm">{errors.name}</p>
            )}
          </div>

          <div>
            <label className="block text-gray-500">Contact Number</label>
            <input
              type="text"
              value={contactNumber}
              onChange={(e) => {
                const formatted = formatContactNumber(e.target.value);
                setContactNumber(formatted);
                validateField("contactNumber", formatted);
              }}
              placeholder="0912-345-67-89"
              className="border rounded px-4 py-2 w-full"
            />
            {errors.contactNumber && (
              <p className="text-red-500 text-sm">{errors.contactNumber}</p>
            )}
          </div>

          <div>
            <label className="block text-gray-500">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                validateField("email", e.target.value);
              }}
              placeholder="example@mail.com"
              className="border rounded px-4 py-2 w-full"
            />
            {errors.email && (
              <p className="text-red-500 text-sm">{errors.email}</p>
            )}
          </div>

          <div className="flex justify-end gap-3 mt-4">
            <button
              type="button"
              className="px-4 py-2 border rounded-2xl border-purple-400"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={handleSave}
              disabled={!isFormValid}
              className={`px-4 py-2 rounded-2xl text-white ${
                isFormValid
                  ? "bg-purple-700 hover:bg-purple-800"
                  : "bg-gray-400 cursor-not-allowed"
              }`}
            >
              {book ? "Save Changes" : "Add Contact"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddEditModal;
