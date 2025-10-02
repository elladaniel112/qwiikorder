import Image from "next/image"

export default function Home() {
  return (
      
    <main className="bg-gray-900 min-h-screen text-white">
      
      <section
        className="relative h-[80vh] flex items-center justify-center text-center"
        style={{
          backgroundImage: "url('/dominos.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>     
        <div className="relative z-10 px-6">
          <h2 className="text-5xl font-bold mb-4">Welcome to Ella's Pastry Haven</h2>
          <p className="mb-6 text-gray-200 text-lg">
            Fast, easy and reliable ordering at your fingertips
          </p>
          <button className="bg-blue-800 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600 transition">
            Start Ordering
          </button>
        </div>
      </section>

      <section className="max-w-6xl mx-auto py-16 px-6">
        <h3 className="text-2xl font-bold mb-8 text-center">Popular Affordable Items</h3>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          
          <div className="bg-gray-800 shadow rounded-lg overflow-hidden hover:shadow-lg transition">
            <img
              src="/burger.jpg"
              alt="Burger"
              className="w-full h-48 object-cover"
            />
            <div className="p-4 text-center">
              <h4 className="font-semibold">Delicious Burger</h4>
              <p className="text-gray-400 mb-3">₦6,500</p>
              <button className="bg-blue-800 text-white px-4 py-2 rounded-lg hover:bg-green-600">
                Order Now
              </button>
            </div>
          </div>
         
          <div className="bg-gray-800 shadow rounded-lg overflow-hidden hover:shadow-lg transition">
            <img
              src="/pizza.jpg"
              alt="Pizza"
              className="w-full h-48 object-cover"
            />
            <div className="p-4 text-center">
              <h4 className="font-semibold">Cheesy Pizza</h4>
              <p className="text-gray-400 mb-3">₦8,800</p>
              <button className="bg-blue-800 text-white px-4 py-2 rounded-lg hover:bg-green-600">
                Order Now
              </button>
            </div>
          </div>
          
          <div className="bg-gray-800 shadow rounded-lg overflow-hidden hover:shadow-lg transition">
            <img
              src="/coffee.jpg"
              alt="Coffee"
              className="w-full h-48 object-cover"
            />
            <div className="p-4 text-center">
              <h4 className="font-semibold">Hot Coffee</h4>
              <p className="text-gray-400 mb-3">₦3,200</p>
              <button className="bg-blue-800 text-white px-4 py-2 rounded-lg hover:bg-green-600">
                Order Now
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

