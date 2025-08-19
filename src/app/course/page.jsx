export default function CoursePage() {
  return (
    <div className="bg-white text-black">
      {/* Course Title */}
      <h1 className="text-center text-2xl font-bold py-6">Course Name</h1>

      {/* Hero Section */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6 px-6">
        {/* Left: Image */}
        <img
          src="/course-name/karate-pose/pose1.png"
          alt="Course Image"
          className="rounded-lg shadow-md w-full h-auto object-cover"
        />

        {/* Right: Course Specifications */}
        <div className="space-y-4">
          <div className="bg-yellow-300 p-4 rounded-lg shadow-md">
            <h2 className="font-bold text-lg mb-2">Specifications of course</h2>
            <p className="text-sm">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Eius unde
              perspiciatis ducimus, rerum nihil molestias illum. Sed perspiciatis
              molestiae accusamus eveniet modi blanditiis repellendus.
            </p>
          </div>
          <p className="text-sm">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eius unde
            perspiciatis ducimus, rerum nihil molestias illum. Sed perspiciatis
            molestiae accusamus eveniet modi blanditiis repellendus.
          </p>
          <button className="bg-yellow-400 text-black px-6 py-2 rounded-lg font-medium hover:bg-yellow-500">
            Enroll At Just Rs. 99/-
          </button>
        </div>
      </div>

      {/* Fees Details */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6 px-6 py-10">
        <div>
          <h2 className="text-xl font-bold mb-4">Fees Details</h2>
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="p-2 border">Course</th>
                <th className="p-2 border">Fees</th>
                <th className="p-2 border">Duration</th>
                <th className="p-2 border">Offer</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-2 border">Black Belt Premium</td>
                <td className="p-2 border">Rs. 10,000</td>
                <td className="p-2 border">4 months</td>
                <td className="p-2 border">20%</td>
              </tr>
              <tr>
                <td className="p-2 border">Final Fees</td>
                <td className="p-2 border">Rs. 8,000</td>
                <td className="p-2 border"></td>
                <td className="p-2 border"></td>
              </tr>
            </tbody>
          </table>
          <button className="mt-4 bg-yellow-400 px-6 py-2 rounded-lg font-medium hover:bg-yellow-500">
            Enroll Today
          </button>
        </div>

        {/* Right Side Images */}
        <div className="grid gap-4">
          <img
          src="/course-name/karate-pose/pose1.png"
            alt="Karate Pose"
            className="rounded-lg shadow-md w-full h-48 object-cover"
          />
          <img
          src="/course-name/karate-pose/pose.png"
            alt="Karate Pose"
            className="rounded-lg shadow-md w-full h-48 object-cover"
          />
        </div>
      </div>

      {/* Additional Text Sections */}
      <div className="max-w-6xl mx-auto px-6 space-y-6 pb-10 text-sm leading-relaxed">
        <p>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eius unde
          perspiciatis ducimus, rerum nihil molestias illum. Sed perspiciatis
          molestiae accusamus eveniet modi blanditiis repellendus.
        </p>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eius unde
          perspiciatis ducimus, rerum nihil molestias illum. Sed perspiciatis
          molestiae accusamus eveniet modi blanditiis repellendus.
        </p>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eius unde
          perspiciatis ducimus, rerum nihil molestias illum. Sed perspiciatis
          molestiae accusamus eveniet modi blanditiis repellendus.
        </p>
      </div>
    </div>
  );
}
