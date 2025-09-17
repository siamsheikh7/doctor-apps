import React, { useState } from "react";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !email.includes("@")) {
      setStatus("error");
      return;
    }

    console.log("Subscribed email:", email);
    setStatus("success");
    setEmail("");
  };

  return (
    <section
      className="relative bg-cover bg-center py-24"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1588776814546-ec74e2ec5a50?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-indigo-900/70"></div>

      {/* Content */}
      <div className="relative max-w-2xl mx-auto px-6 text-center">
        <div className="backdrop-blur-lg bg-white/20 rounded-3xl p-10 shadow-2xl">
          <h2 className="text-3xl font-bold text-white mb-4">
            📬 Subscribe & Stay Updated
          </h2>
          <p className="text-white/80 text-lg mb-6">
            Get health tips, news, and exclusive offers delivered to your inbox.
          </p>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col md:flex-row gap-1 justify-center"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full md:w-2/3 px-4 py-3 bg-white rounded-xl text-gray-900 outline-none focus:ring-2 focus:ring-blue-400"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-yellow-400 hover:bg-yellow-600 cursor-pointer text-white font-semibold rounded-xl shadow-lg transition-all duration-300"
            >
              Subscribe
            </button>
          </form>

          {status === "success" && (
            <p className="mt-4 text-green-300">✅ You are now subscribed!</p>
          )}
          {status === "error" && (
            <p className="mt-4 text-red-300">
              ⚠️ Please enter a valid email address.
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
