import Image from 'next/image';

export default function Home() {
  return (
    <main className="min-h-screen bg-[url('/background.jpg')] 
      bg-center bg-cover px-28 py-5">
      <div className="container">
        <nav className="flex items-center">
          <Image src="/globe.svg" alt="globe" width={40} height={32} />
          <ul className='flex-1 text-center'>
            <li className="list-none inline-block px-5">
              <a href="#" className='no-underline text-white px-2'>Home</a>
            </li>
            <li className="list-none inline-block px-5">
              <a href="#" className='no-underline text-white px-2'>About</a>
            </li>
            <li className="list-none inline-block px-5">
              <a href="#" className='no-underline text-white px-2'>Features</a>
            </li>
            <li className="list-none inline-block px-5">
              <a href="#" className='no-underline text-white px-2'>Contact</a>
            </li>
          </ul>
          <Image src="/file.svg" alt="file" width={40} height={32} />
        </nav>
        <div className='text-white mt-48 max-w-lg'>
          <h1 className='text-5xl font-bold mb-6'>Welcome to Our Website</h1>
          <p className='text-lg mb-8'>
            Discover amazing content and connect with a vibrant community. Join us today and explore the endless possibilities!
          </p>
          <button className='bg-blue-700 hover:bg-blue-600 text-white 
            font-semibold py-3 px-6 rounded-lg cursor-pointer'>
            Get Started
          </button>
        </div>
      </div>
    </main>
  );
}
