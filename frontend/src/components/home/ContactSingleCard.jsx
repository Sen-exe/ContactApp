import React, { useState } from "react";
import { AiOutlineEdit } from "react-icons/ai";
import { MdOutlineDelete } from "react-icons/md";
import AddEditModal from "./AddEditModal";
import ConfirmModal from "./ConfirmModal";
import axios from "axios";
import { Link } from "react-router-dom";

const ContactSingleCard = ({ book, refreshBooks, handleSuccess }) => {
  const [selectedBook, setSelectedBook] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const handleDelete = async () => {
    try {
      await axios.delete(`http://localhost:5000/books/${book._id}`);
      refreshBooks();
      handleSuccess("delete");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="border-1 border-gray-500 rounded-lg px-3 py-2 m-3 relative hover:shadow-xl">
      <div className="flex justify-between">
        <Link to={`/books/details/${book._id}`} className="flex-1" aria-label="Contact Details Link">
          <div className="flex flex-col gap-y-2 p-2 rounded-lg hover:bg-gray-200">
            <h2 className="font-bold" aria-label="Contact Name">{book.name}</h2>
            <h2 aria-label="Contact Number">{book.number}</h2>
            <h2 aria-label="Contact Email">{book.email}</h2>
          </div>
        </Link>

        <div className="flex gap-x-3 p-4">
          <AiOutlineEdit
            className="text-2xl hover:text-green-900 cursor-pointer"
            onClick={() => setSelectedBook(book)}
          />
          <MdOutlineDelete
            className="text-2xl text-red-600 hover:text-red-800 cursor-pointer"
            onClick={() => setShowDeleteModal(true)}
          />
        </div>
      </div>

      {selectedBook && (
        <AddEditModal
          book={selectedBook}
          onClose={() => setSelectedBook(null)}
          refreshBooks={refreshBooks}
          onSuccess={handleSuccess}
        />
      )}

      {showDeleteModal && (
        <ConfirmModal
          title="Delete Contact"
          message={`Are you sure you want to delete ${book.name}?`}
          onClose={() => setShowDeleteModal(false)}
          onConfirm={handleDelete} 
        />
      )}
    </div>
  );
};

export default ContactSingleCard;
