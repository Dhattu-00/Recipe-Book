'use client';

import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold text-center mb-6 text-green-700">About Our Recipe App</h1>
      
      <p className="text-lg text-gray-700 mb-4 text-center">
        Welcome to the Recipe App – your go-to place for exploring and sharing amazing recipes.
      </p>

      <p className="text-md text-gray-600 mb-10 text-center">
        Built with ❤️ using Next.js, Firebase, and Tailwind CSS. Our mission is to make cooking inspiring and accessible to all.
      </p>

      {/* Team Section */}
      <h2 className="text-2xl font-semibold mb-4">Meet the Team</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
        <div className="bg-white shadow rounded-lg p-4 text-center">
          <h3 className="text-xl font-bold mb-1">Dattatreya</h3>
          <p className="text-sm text-gray-600">Developer & Designer</p>
          <Link href="https://github.com/yourusername" className="text-blue-500 text-sm">
            GitHub Profile
          </Link>
        </div>
        
      </div>

      {/* Contact Form */}
      <h2 className="text-2xl font-semibold mb-4">Contact Us</h2>
      <form className="grid gap-4 mb-10">
        <input
          type="text"
          placeholder="Your Name"
          className="border px-4 py-2 rounded-md w-full"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="border px-4 py-2 rounded-md w-full"
        />
        <textarea
          placeholder="Your Message"
          rows={4}
          className="border px-4 py-2 rounded-md w-full"
        />
        <button
          type="submit"
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-md"
        >
          Send Message
        </button>
      </form>

      {/* Footer Social Links */}
      <div className="text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Recipe App •
        {' '}
        <Link href="https://github.com/yourusername" className="text-blue-500 hover:underline">GitHub</Link>
        {' | '}
        <Link href="https://twitter.com/yourusername" className="text-blue-500 hover:underline">Twitter</Link>
      </div>
    </div>
  );
}
