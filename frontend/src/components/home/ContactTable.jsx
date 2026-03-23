import { AiOutlineEdit } from "react-icons/ai";
import { MdOutlineDelete } from "react-icons/md";
import { useState } from "react";
import AddEditModal from "./AddEditModal";
import { Link } from "react-router-dom";
import ConfirmModal from "./ConfirmModal";
import axios from "axios";

const ContactTable = ({ books, refreshBooks, handleSuccess }) => {
  const [selectedBook, setSelectedBook] = useState(null);
  const [bookToDelete, setBookToDelete] = useState();

  const handleDelete = async (book) => {
    try {
      await axios.delete(`http://localhost:5000/books/${book._id}`);
      refreshBooks();
      handleSuccess("delete");
      setBookToDelete(null);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      <table className="w-full border-spacing-2">
        <thead>
          <tr>
            <th className="border border-slate-600 text-white bg-purple-800" aria-label="Name">
              Name
            </th>
            <th className="border border-slate-600 text-white max-md:hidden bg-purple-800" aria-label="Contact Number">
              Contact Number
            </th>
            <th className="border border-slate-600 text-white max-md:hidden bg-purple-800" aria-label="Email Address">
              Email Address
            </th>
            <th className="border border-slate-600 text-white bg-purple-800">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {books.map((book) => (
            <tr key={book._id} className="h-8">
              <td className="border border-slate-700 rounded-md text-center max-md:hidden underline">
                <Link to={`/books/details/${book._id}`}>{book.name}</Link>
              </td>
              
              <td className="border border-slate-700 rounded-md text-center max-md:hidden">
                {book.number}
              </td>
              <td className="border border-slate-700 rounded-md text-center max-md:hidden">
                {book.email}
              </td>
              <td className="border border-slate-700 rounded-md text-center">
                <div className="flex justify-center gap-x-4">
                  <AiOutlineEdit
                    className="text-2xl cursor-pointer hover:text-green-900"
                    onClick={() => setSelectedBook(book)}
                  />
                  <MdOutlineDelete
                    className="text-red-600 text-2xl cursor-pointer hover:text-red-800"
                    onClick={() => setBookToDelete(book)}
                  />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {selectedBook && (
        <AddEditModal
          book={selectedBook}
          onClose={() => setSelectedBook(null)}
          refreshBooks={refreshBooks}
          onSuccess={handleSuccess}
        />
      )}

      {bookToDelete && (
        <ConfirmModal
          title="Delete Contact"
          message={`Are you sure you want to delete ${bookToDelete.name}?`}
          onClose={() => setBookToDelete(null)}
          onConfirm={() => handleDelete(bookToDelete)}
        />
      )}
    </>
  );
};

export default ContactTable;
