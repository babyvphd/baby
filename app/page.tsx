import Image from "next/image";
import Navbar from "../components/Navbar";

export default function Home() {
  return (
    <>
  <Navbar />

  <main className="min-h-screen bg-slate-950 text-white">

    <section className="min-h-screen flex items-center">

      <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Side */}

        <div>

          <p className="text-blue-400 text-xl mb-4">
            👋 Hello, I'm
          </p>

          <h1 className="text-7xl font-extrabold mb-6">
            Baby
          </h1>

          <h2 className="text-3xl text-gray-300 mb-8">
            AI Researcher
            <br />
            3D Vision • LiDAR • Deep Learning
          </h2>

          <p className="text-gray-400 leading-8 text-lg">

            Developing intelligent perception systems for autonomous
            driving using prototype learning, graph neural networks,
            frequency-domain learning, and unsupervised semantic
            segmentation.

          </p>

          <div className="mt-10 flex gap-5">

            <button className="bg-blue-600 hover:bg-blue-500 px-8 py-4 rounded-xl font-semibold transition">

              Explore Research

            </button>

            <button className="border border-gray-600 hover:bg-slate-800 px-8 py-4 rounded-xl transition">

              Contact Me

            </button>

          </div>

        </div>

        {/* Right Side */}

        <div className="flex justify-center">

          <Image
            src="/images/profile.jpg"
            alt="Baby"
            width={380}
            height={380}
            className="rounded-full border-4 border-blue-500 shadow-2xl object-cover"
          />

        </div>

      </div>

    </section>

  </main>

</>
  );
}