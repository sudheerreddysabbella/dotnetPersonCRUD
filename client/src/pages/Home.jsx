import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="flex min-h-[calc(100vh-80px)] flex-col items-center justify-center px-4 text-center">
        <h1 className="mb-4 bg-gradient-to-r from-indigo-500 to-pink-500 bg-clip-text text-4xl font-bold text-transparent md:text-5xl">
            Welcome to Person CRUD
        </h1>

        <p className="max-w-xl text-lg text-gray-600">
            Create, view, update, and delete people with a clean and simple
            interface.
        </p>
        <Link to='/person' className="mt-8 rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white shadow hover:bg-indigo-700 transition">
            Manage Persons
        </Link>
    </div>
  );
}

export default Home