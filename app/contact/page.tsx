
import Link from "next/link";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-blue-950 text-white py-20 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Contact Us
        </h1>
        <p className="text-lg text-blue-100 max-w-2xl mx-auto">
          Have a question or need help with your reservation?
          We’re here to help. Get in touch with our team.
        </p>
      </section>

      {/* Contact Content */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

          {/* Contact Information */}
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">
              Get in Touch
            </h2>

            <p className="text-gray-600 leading-relaxed mb-8">
              Whether you have questions about our services,
              need help making a reservation, or want to share
              feedback, feel free to contact us.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <span className="text-2xl">📍</span>
                <div>
                  <h3 className="font-semibold text-gray-800">
                    Our Location
                  </h3>
                  <p className="text-gray-600">
                    Alexandria, Egypt
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="text-2xl">📧</span>
                <div>
                  <h3 className="font-semibold text-gray-800">
                    Email Address
                  </h3>
                  <a
                    href="mailto:support@example.com"
                    className="text-blue-600 hover:underline"
                  >
                    support@example.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="text-2xl">📞</span>
                <div>
                  <h3 className="font-semibold text-gray-800">
                    Phone Number
                  </h3>
                  <a
                    href="tel:+201000000000"
                    className="text-blue-600 hover:underline"
                  >
                    +20 100 000 0000
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="text-2xl">🕒</span>
                <div>
                  <h3 className="font-semibold text-gray-800">
                    Working Hours
                  </h3>
                  <p className="text-gray-600">
                    Saturday – Thursday: 9 AM – 6 PM
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Send Us a Message
            </h2>

            <form className="space-y-5">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Full Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  placeholder="Enter message subject"
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Write your message here..."
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-950 text-white font-semibold py-3 rounded-lg hover:bg-blue-900 transition-colors duration-200 cursor-pointer"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-blue-950 py-12 px-6 text-center border-t text-white">
        <h2 className="text-2xl font-bold mb-3">
          Ready to Make a Reservation?
        </h2>
        <p className="text-gray-400 mb-6">
          Explore our available services and book your next appointment.
        </p>
        <Link
          href="/"
          className="inline-block bg-white px-8 py-3 rounded-lg font-semibold text-blue-950 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-100"
        >
          Explore Services
        </Link>
      </section>
    </main>
  );
}
