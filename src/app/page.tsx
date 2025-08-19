// pages/home.jsx
export default function Home() {
  return (
    <div>

      {/* 1️⃣ Hero Section */}
      <section
        className="relative h-screen bg-cover bg-center"
        style={{ backgroundImage: "url('/hero-bg.jpg')" }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-center items-center text-center text-white px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Karate Excellence Begins Here
          </h1>
          <p className="text-lg mb-6">
            Join the journey of discipline, strength, and focus
          </p>
          <div className="space-x-4">
            <button className="bg-yellow-400 text-black px-6 py-3 rounded-full font-medium hover:bg-yellow-500">
              Join Now
            </button>
            <button className="bg-transparent border border-white px-6 py-3 rounded-full font-medium hover:bg-white hover:text-black">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* 2️⃣ Achievements Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
          {[
            { title: "Certified Authority", desc: ["Recognition", "Global standards", "Trusted by students"] },
            { title: "Course Variety", desc: ["Multiple levels", "Specialized training", "Personal growth"] },
            { title: "Expert Karate Adults", desc: ["Professional trainers", "Decades of experience", "Winning record"] },
            { title: "Kids Karate Classes", desc: ["Fun learning", "Confidence building", "Safe environment"] },
          ].map((item, i) => (
            <div key={i} className="p-6 border rounded-lg shadow-sm">
              <h3 className="text-xl font-bold mb-4">{item.title}</h3>
              <ul className="text-gray-600 space-y-2 mb-4">
                {item.desc.map((d, idx) => (
                  <li key={idx}>✔ {d}</li>
                ))}
              </ul>
              <button className="bg-yellow-400 px-4 py-2 rounded-full font-medium hover:bg-yellow-500">
                Learn More
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 3️⃣ Stats Section */}
      <section
        className="py-16 bg-cover bg-center text-white"
        style={{ backgroundImage: "url('/stats-bg.jpg')" }}
      >
        <div className="max-w-6xl mx-auto px-4 text-center grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { number: "8K+", label: "Students Trained" },
            { number: "20+", label: "Years of Experience" },
            { number: "20+", label: "Expert Trainers" },
          ].map((s, i) => (
            <div key={i}>
              <h2 className="text-4xl font-bold">{s.number}</h2>
              <p className="mt-2">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4️⃣ Highlight Banner */}
      <section className="bg-yellow-400 text-black py-4 text-center font-medium">
        🎯 Highlight: World-Class Karate Training, Achievements across the globe!
      </section>

      {/* 5️⃣ Testimonials Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {[
            { name: "John Doe", review: "Amazing training and friendly atmosphere!" },
            { name: "Jane Smith", review: "Improved my focus and discipline immensely." },
            { name: "Mike Ross", review: "Best karate school in the city." },
          ].map((t, i) => (
            <div key={i} className="p-6 border rounded-lg shadow-sm">
              <p className="text-gray-600 mb-4">"{t.review}"</p>
              <h4 className="font-bold">{t.name}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* 6️⃣ Contact Form Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Form */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold mb-4">Contact Us</h3>
            <form className="space-y-4">
              <input type="text" placeholder="Name" className="w-full border px-4 py-2 rounded-lg" />
              <input type="email" placeholder="Email" className="w-full border px-4 py-2 rounded-lg" />
              <textarea placeholder="Message" className="w-full border px-4 py-2 rounded-lg"></textarea>
              <button className="bg-yellow-400 w-full py-2 rounded-lg font-medium hover:bg-yellow-500">
                Send Message
              </button>
            </form>
          </div>

          {/* Text */}
          <div>
            <h2 className="text-3xl font-bold mb-4">
              Let’s Start Your Path to Power and Discipline
            </h2>
            <p className="text-gray-600">
              Join our classes today and become part of our karate family. We help you achieve your fitness and discipline goals with world-class training.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}
