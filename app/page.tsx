import Navbar from "../components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-950 text-white">

        <section className="flex flex-col items-center justify-center min-h-screen px-6">

          <h1 className="text-6xl font-bold mb-6">
            Baby
          </h1>

          <h2 className="text-2xl text-gray-300 mb-8">
            Researcher in 3D Computer Vision & LiDAR AI
          </h2>

          <p className="max-w-3xl text-center text-lg text-gray-400">
            Developing next-generation AI for unsupervised semantic
            segmentation, prototype learning, graph neural networks,
            and frequency-domain learning for autonomous driving.
          </p>

          <div className="mt-10 flex gap-6">
            <button className="bg-blue-600 px-8 py-3 rounded-xl hover:bg-blue-500 transition">
              My Research
            </button>

            <button className="border border-gray-500 px-8 py-3 rounded-xl hover:bg-gray-800 transition">
              Contact
            </button>
          </div>

        </section>

      </main>
    </>
  );
}