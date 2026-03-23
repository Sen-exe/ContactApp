/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react";
import axios from "axios";
import Spinner from "../components/Spinner";
import ContactCard from "../components/home/ContactCard";
import ContactTable from "../components/home/ContactTable";
import { HiMiniBars4 } from "react-icons/hi2";
import { HiMiniSquares2X2 } from "react-icons/hi2";
import AddEditModal from "../components/home/AddEditModal";
import Snackbar from "../components/utils/snackbar";

const Home = () => {
  const [showModal, setShowModal] = useState(false);
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showType, setShowtype] = useState("table");
  const [snackbar, setSnackbar] = useState(null);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const response = await axios.get("http://localhost:5000/books");
      setBooks(response.data.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

const handleSuccess = (type) => {
  let message = "";
  if (type === "update") message = "Contact updated successfully!";
  else if (type === "add") message = "Contact added successfully!";
  else if (type === "delete") message = "Contact deleted successfully!";

  setSnackbar({
    message,
    type: "success",
  });
};


  useEffect(() => {
    fetchBooks();
  }, []);

  return (
    <div className="pl-30 pr-30 m-10">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl my-8 font-bold" aria-label="Contacts Information">Contacts Information</h1>

        <button
          className="bg-purple-600 text-white font-bold py-2 px-4 rounded-3xl"
          onClick={() => setShowModal(true)}
        >
          Add New Contact
        </button>
      </div>

      <div className="justify-start">
        <h1>
          Your list of contacts appear here. To add a new contact, click on the
        </h1>
        <h1 aria-label="Add new contact button">Add New Contact Button </h1>
      </div>

      <div className="flex justify-end items-center gap-x-1 pb-5 pt-5">
        <button
          className={`text-2xl ${showType === "table" ? "text-gray-400 cursor-not-allowed" : "text-black hover:text-gray-700"}`}
          onClick={() => setShowtype("table")}
          disabled={showType === "table"}
          aria-label="Switch to Table View"
        >
          <HiMiniBars4 />
        </button>

        <button
          className={`text-2xl ${showType === "card" ? "text-gray-400 cursor-not-allowed" : "text-black hover:text-gray-700"}`}
          onClick={() => setShowtype("card")}
          disabled={showType === "card"}
          aria-label="Switch to Card View"
        >
          <HiMiniSquares2X2 />
        </button>
      </div>

      {showModal && (
        <AddEditModal
          onClose={() => setShowModal(false)}
          refreshBooks={fetchBooks}
          onSuccess={handleSuccess}
        />
      )}

      {snackbar && (
        <Snackbar
          message={snackbar.message}
          type={snackbar.type}
          onClose={() => setSnackbar(null)}
        />
      )}

      {  showType === "table" ? (
        <ContactTable books={books} refreshBooks={fetchBooks} handleSuccess={handleSuccess} />
      ) : (
        <ContactCard books={books} refreshBooks={fetchBooks} handleSuccess={handleSuccess} />
      )}
    </div>
  );
};

export default Home;
