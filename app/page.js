
import Image from "next/image";

export default function Home() {
  return (
    <main className="relative min-h-screen text-white overflow-hidden">
      
      <div className="absolute inset-0">
        <Image
          src="/food.jpg"
          alt="Background"
          fill
          className="object-cover brightness-50"
          priority
        />
      </div>

      
      <section className="relative flex flex-col md:flex-row items-center justify-between min-h-screen px-10 md:px-20 ">
        
        <div className="z-10 md:w-1/2 text-center md:text-left space-y-4">
          <h1 className="text-4xl md:text-6xl mt-3 font-extrabold text-pink-400 leading-tight drop-shadow-lg">
             Ella’s Pastry 
          </h1>
          <p className="text-gray-200 text-lg leading-relaxed max-w-md">
            Discover the sweet side of life — handcrafted pastries, warm meals,
            and delightful desserts made fresh every morning.
          </p>
          <p className="text-gray-300 text-base leading-relaxed max-w-md">
            Step into our cozy shop and experience the aroma of freshly baked
            treats. From morning bites to evening delights, Ella’s Pastry Haven
            brings smiles in every serving.
          </p>
          <button className="bg-pink-500 hover:bg-pink-600 text-white px-10 py-3 rounded-full font-semibold shadow-lg transition-transform hover:scale-105 cursor-pointer">
            Order Now
          </button>
        </div>

      
        <div className="z-10 relative md:w-1/2 grid grid-cols-2 gap-6 mt-12 md:mt-0 transform rotate-[-3deg]">
          
          <div className="relative w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden shadow-2xl hover:scale-110 transition-all duration-500 rotate-3 cursor-pointer">
            <Image src="/order.jpg" alt="Order meal" fill className="object-cover" />
          </div>

          
          <div className="relative w-56 h-44 md:w-64 md:h-52 rounded-[60%_40%_50%_50%/50%_60%_40%_50%] overflow-hidden shadow-2xl hover:scale-110 transition-all duration-500 rotate-[-3deg] cursor-pointer">
            <Image src="/burger.jpg" alt="Burger" fill className="object-cover" />
          </div>

          
          <div className="relative w-56 h-48 md:w-64 md:h-56 rounded-[70%_30%_50%_50%/50%_60%_40%_50%] overflow-hidden shadow-2xl hover:scale-110 transition-all duration-500 rotate-6 cursor-pointer">
            <Image src="/pizza.jpg" alt="Pizza" fill className="object-cover" />
          </div>

          
          <div className="relative w-56 h-48 md:w-64 md:h-56 rounded-[50%_50%_40%_60%/60%_40%_60%_40%] overflow-hidden shadow-2xl hover:scale-110 transition-all duration-500 rotate-[-4deg] cursor-pointer">
            <Image src="/recep.jpg" alt="Reception Area" fill className="object-cover" />
          </div>
        </div>
      </section>

      
      <section className="relative z-10  py-12 px-10 md:px-20 text-center">
        <h2 className="text-3xl font-bold text-pink-400 mb-6">In Our Paradize Of Sweet Pastries</h2>
        <p className="max-w-3xl mx-auto text-gray-300 text-lg leading-relaxed">
          From the moment you walk in, you’re greeted with warm smiles and
          delightful aromas. Our friendly receptionist is always ready to take
          your order, and our chefs work with love to make every plate a piece
          of art. Whether you dine in or order online, Ella’s Pastry  is
          your perfect destination for all things sweet and savory.
        </p>
      </section>

      
  
    </main>
  );
}
