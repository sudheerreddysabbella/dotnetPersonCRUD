const About = () => {
  return (
    <div className="flex min-h-[calc(100vh-80px)] flex-col items-center justify-center px-4 text-center">
      <h1 className="mb-4 bg-gradient-to-r from-indigo-500 to-pink-500 bg-clip-text text-4xl font-bold text-transparent md:text-5xl">
        About This Project
      </h1>

      <p className="max-w-2xl text-lg text-gray-600">
        Person CRUD is a full-stack application built with ASP.NET Core and
        React. It demonstrates clean architecture, RESTful APIs, and basic CRUD
        operations with a modern frontend.
      </p>
    </div>
  );
}

export default About;