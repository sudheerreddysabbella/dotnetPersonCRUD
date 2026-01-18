import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="flex min-h-[calc(100vh-80px)] flex-col items-center justify-center px-4 text-center">
      <h1 className="mb-2 text-6xl font-extrabold text-gray-800">404</h1>

      <p className="mb-6 text-lg text-gray-600">
        The page you are looking for does not exist.
      </p>

      <Link
        to="/"
        className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white shadow transition hover:bg-indigo-700"
      >
        Go Home
      </Link>
    </div>
  );
}

export default NotFound;