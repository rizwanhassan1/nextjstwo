import Header from "../components/Header";

export default function ContactPage() {
  return (
    <main>
      <Header />
      <section className="flex flex-col items-center justify-center py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-6">Contact Us</h2>
        <p className="mb-8 max-w-xl text-gray-700">
          Have questions or need help? Get in touch with us!
        </p>
        <form className="bg-white shadow-md rounded-lg p-6 w-full max-w-md">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full mb-4 p-3 border rounded-lg"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full mb-4 p-3 border rounded-lg"
          />
          <textarea
            placeholder="Your Message"
            className="w-full mb-4 p-3 border rounded-lg h-32"
          ></textarea>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Send Message
          </button>
        </form>
      </section>
    </main>
  );
}
