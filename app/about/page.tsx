
import Link from "next/link";

const features = [
  {
    icon: "📅",
    title: "Easy Reservations",
    description:
      "Book your desired services quickly and easily with just a few clicks.",
  },
  {
    icon: "⏰",
    title: "Save Your Time",
    description:
      "Find and reserve services without unnecessary calls or long waiting times.",
  },
  {
    icon: "⭐",
    title: "Customer Reviews",
    description:
      "Explore service ratings and reviews to make better decisions.",
  },
  {
    icon: "🔒",
    title: "Reliable Experience",
    description:
      "Manage your reservations through a convenient and organized platform.",
  },
];

const steps = [
  {
    number: "01",
    title: "Explore Services",
    description:
      "Browse our available services and find the one that matches your needs.",
  },
  {
    number: "02",
    title: "Choose Your Service",
    description:
      "View service details, prices, ratings, and other important information.",
  },
  {
    number: "03",
    title: "Make a Reservation",
    description:
      "Select your preferred date and time and submit your reservation.",
  },
  {
    number: "04",
    title: "Enjoy Your Service",
    description:
      "Keep track of your reservation and enjoy a smooth experience.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gray-50">

      {/* Hero Section */}
      <section className="bg-blue-950 px-6 py-20 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <span className="text-sm font-semibold uppercase tracking-widest text-blue-300">
            About Our Platform
          </span>

          <h1 className="mt-4 text-4xl font-bold md:text-5xl">
            Making Service Reservations Simple
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-blue-100">
            We make finding, booking, and managing services easier.
            Our platform connects customers with the services they need
            through a simple and convenient experience.
          </p>

          <Link
            href="/"
            className="mt-8 inline-block rounded-lg bg-white px-7 py-3 font-semibold text-blue-950 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-100"
          >
            Explore Services
          </Link>
        </div>
      </section>

      {/* Who We Are */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <span className="font-semibold text-blue-600">
              WHO WE ARE
            </span>

            <h2 className="mt-3 text-3xl font-bold text-gray-900">
              Your Trusted Service Reservation Platform
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              Our Service Reservation Portal is designed to simplify
              the way people discover and reserve services. We provide
              a centralized platform where customers can explore
              available services, compare options, and make reservations
              without complicated procedures.
            </p>

            <p className="mt-4 leading-8 text-gray-600">
              Whether you are looking for a specific service or
              managing your existing reservations, our platform
              helps make the entire process more organized and
              convenient.
            </p>
          </div>

          <div className="flex min-h-72 items-center justify-center rounded-2xl bg-blue-100 p-10">
            <div className="text-center">
              <span className="text-7xl">📋</span>
              <h3 className="mt-5 text-2xl font-bold text-blue-950">
                Everything in One Place
              </h3>
              <p className="mt-3 text-gray-600">
                Discover, reserve, and manage your services easily.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="bg-white px-6 py-16">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-gray-100 bg-gray-50 p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg">
            <span className="text-4xl">🎯</span>
            <h2 className="mt-5 text-2xl font-bold text-gray-900">
              Our Mission
            </h2>
            <p className="mt-4 leading-7 text-gray-600">
              Our mission is to simplify service reservations by
              providing an accessible, efficient, and user-friendly
              platform that saves customers time and effort.
            </p>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-gray-50 p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg">
            <span className="text-4xl">🚀</span>
            <h2 className="mt-5 text-2xl font-bold text-gray-900">
              Our Vision
            </h2>
            <p className="mt-4 leading-7 text-gray-600">
              Our vision is to become a trusted destination for
              service reservations, creating a better connection
              between customers and service providers.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-12 text-center">
          <span className="font-semibold text-blue-600">
            WHY CHOOSE US
          </span>

          <h2 className="mt-3 text-3xl font-bold text-gray-900">
            Designed Around Your Needs
          </h2>

          <p className="mt-4 text-gray-600">
            We focus on making every reservation simple and convenient.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-300 hover:shadow-xl"
            >
              <span className="text-4xl">{feature.icon}</span>

              <h3 className="mt-5 text-lg font-bold text-gray-900">
                {feature.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-white px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <span className="font-semibold text-blue-600">
              SIMPLE PROCESS
            </span>

            <h2 className="mt-3 text-3xl font-bold text-gray-900">
              How It Works
            </h2>

            <p className="mt-4 text-gray-600">
              Four simple steps to complete your reservation.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <div key={step.number} className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-950 text-xl font-bold text-white">
                  {step.number}
                </div>

                <h3 className="mt-5 text-lg font-bold text-gray-900">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-gray-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="bg-blue-950 px-6 py-16 text-center text-white">
        <h2 className="text-3xl font-bold">
          Ready to Book Your Next Service?
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-blue-100">
          Start exploring available services and enjoy a simple
          and convenient reservation experience.
        </p>

        <Link
          href="/dashboard"
          className="mt-8 inline-block rounded-lg bg-white px-8 py-3 font-semibold text-blue-950 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-100"
        >
          Get Started
        </Link>
      </section>

    </main>
  );
}
