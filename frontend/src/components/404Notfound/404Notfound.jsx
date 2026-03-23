import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center">
      <h1 className="text-6xl font-bold text-purple-600">404</h1>
      <p className="text-xl mt-4">Oops! Page not found.</p>

      <Link
        to="/"
        className="mt-6 px-6 py-2 bg-black text-white rounded-lg hover:bg-blue-700 transition"
      >
        Go Back Home
      </Link>
    </div>
  );
};

export default NotFound;
