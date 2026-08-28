function NotFound() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="rounded-2xl bg-white p-10 text-center shadow-lg">
        <h1 className="text-5xl font-bold text-red-500">
          404
        </h1>

        <h2 className="mt-4 text-2xl font-semibold text-gray-800">
          Page Not Found
        </h2>

        <p className="mt-3 text-gray-600">
          The page you are looking for does not exist.
        </p>
      </div>
    </div>
  );
}

export default NotFound;