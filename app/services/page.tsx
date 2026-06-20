export default function ServicesPage() {
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-4">Our Services</h1>

      <p className="text-lg text-gray-700 mb-6">
        We offer a comprehensive range of financial services and loan products tailored to meet your needs.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-3">Business Services</h2>
          <p className="text-gray-600">Explore our business loan products and services.</p>
        </div>
      </div>
    </div>
  );
}
