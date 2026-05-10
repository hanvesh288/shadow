export default function CyberpunkAnimeHomepage() {
  const animeList = [
    {
      title: 'Shadow Reign',
      genre: 'Action',
      image:
        'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1200&auto=format&fit=crop',
    },
    {
      title: 'Neo Blade',
      genre: 'Cyberpunk',
      image:
        'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?q=80&w=1200&auto=format&fit=crop',
    },
    {
      title: 'Mirai Zero',
      genre: 'Sci-Fi',
      image:
        'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop',
    },
    {
      title: 'Phantom Grid',
      genre: 'Thriller',
      image:
        'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1200&auto=format&fit=crop',
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#00bfff33,transparent_50%)]" />

      <nav className="relative z-10 flex items-center justify-between px-8 py-5 border-b border-cyan-500/20 backdrop-blur-md bg-black/40">
        <div>
          <h1 className="text-3xl font-black tracking-widest text-cyan-400 drop-shadow-[0_0_10px_#00ccff]">
            NEO ANIME
          </h1>
        </div>

        <div className="hidden md:flex gap-8 text-gray-300 font-medium">
          <a href="#" className="hover:text-cyan-400 transition">Home</a>
          <a href="#" className="hover:text-cyan-400 transition">Trending</a>
          <a href="#" className="hover:text-cyan-400 transition">Genres</a>
          <a href="#" className="hover:text-cyan-400 transition">Uploads</a>
        </div>

        <div className="flex gap-4">
          <button className="px-5 py-2 rounded-xl border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black transition duration-300 shadow-[0_0_15px_#00ccff]">
            Login
          </button>
          <button className="px-5 py-2 rounded-xl bg-cyan-400 text-black font-semibold hover:scale-105 transition duration-300 shadow-[0_0_20px_#00ccff]">
            Upload
          </button>
        </div>
      </nav>

      <section className="relative z-10 px-8 md:px-20 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="uppercase tracking-[0.4em] text-cyan-400 mb-4">
            Cyberpunk Anime Streaming
          </p>

          <h2 className="text-5xl md:text-7xl font-black leading-tight mb-6">
            Stream The
            <span className="block text-cyan-400 drop-shadow-[0_0_20px_#00ccff]">
              Future Of Anime
            </span>
          </h2>

          <p className="text-gray-400 text-lg leading-relaxed max-w-xl mb-8">
            Experience a next-generation anime platform with futuristic visuals,
            glowing cyberpunk aesthetics, immersive streaming, and ultra-modern
            UI interactions.
          </p>

          <div className="flex flex-wrap gap-4">
            <button className="px-8 py-4 rounded-2xl bg-cyan-400 text-black font-bold shadow-[0_0_25px_#00ccff] hover:scale-105 transition duration-300">
              Watch Now
            </button>

            <button className="px-8 py-4 rounded-2xl border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black transition duration-300">
              Download App
            </button>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 bg-cyan-400 blur-3xl opacity-20 rounded-full" />

          <img
            src="https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1200&auto=format&fit=crop"
            alt="anime"
            className="relative rounded-3xl border border-cyan-400/40 shadow-[0_0_40px_#00ccff55] object-cover w-full h-[500px]"
          />
        </div>
      </section>

      <section className="relative z-10 px-8 md:px-20 pb-20">
        <div className="flex items-center justify-between mb-10">
          <h3 className="text-3xl font-bold text-cyan-400">
            Trending Anime
          </h3>

          <button className="text-gray-400 hover:text-cyan-400 transition">
            View All
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {animeList.map((anime, index) => (
            <div
              key={index}
              className="group rounded-3xl overflow-hidden border border-cyan-500/20 bg-[#0b0b0b] hover:border-cyan-400 transition duration-300 hover:shadow-[0_0_25px_#00ccff55]"
            >
              <div className="overflow-hidden">
                <img
                  src={anime.image}
                  alt={anime.title}
                  className="h-72 w-full object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              <div className="p-5">
                <h4 className="text-2xl font-bold mb-2">{anime.title}</h4>

                <p className="text-cyan-400 mb-4">{anime.genre}</p>

                <div className="flex gap-3">
                  <button className="flex-1 py-2 rounded-xl bg-cyan-400 text-black font-semibold hover:scale-105 transition duration-300">
                    Watch
                  </button>

                  <button className="flex-1 py-2 rounded-xl border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black transition duration-300">
                    Download
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="relative z-10 px-8 md:px-20 pb-24">
        <div className="rounded-3xl border border-cyan-400/20 bg-[#0a0a0a] p-10 shadow-[0_0_30px_#00ccff22]">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h3 className="text-4xl font-black mb-5 text-cyan-400">
                Admin Upload System
              </h3>

              <p className="text-gray-400 leading-relaxed mb-6">
                Easily manage anime uploads, episode updates, thumbnails,
                streaming links, and featured banners using a futuristic admin
                dashboard.
              </p>

              <div className="flex gap-4">
                <button className="px-7 py-3 rounded-xl bg-cyan-400 text-black font-bold hover:scale-105 transition duration-300">
                  Open Dashboard
                </button>

                <button className="px-7 py-3 rounded-xl border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black transition duration-300">
                  Manage Users
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-5">
              <div className="rounded-2xl border border-cyan-400/20 bg-black/40 p-6 backdrop-blur-md">
                <h4 className="text-cyan-400 text-3xl font-black">120+</h4>
                <p className="text-gray-400 mt-2">Anime Uploaded</p>
              </div>

              <div className="rounded-2xl border border-cyan-400/20 bg-black/40 p-6 backdrop-blur-md">
                <h4 className="text-cyan-400 text-3xl font-black">50K</h4>
                <p className="text-gray-400 mt-2">Active Users</p>
              </div>

              <div className="rounded-2xl border border-cyan-400/20 bg-black/40 p-6 backdrop-blur-md">
                <h4 className="text-cyan-400 text-3xl font-black">4K</h4>
                <p className="text-gray-400 mt-2">Downloads Daily</p>
              </div>

              <div className="rounded-2xl border border-cyan-400/20 bg-black/40 p-6 backdrop-blur-md">
                <h4 className="text-cyan-400 text-3xl font-black">24/7</h4>
                <p className="text-gray-400 mt-2">Streaming Servers</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-cyan-500/20 px-8 md:px-20 py-8 text-center text-gray-500">
        © 2026 NEO ANIME • Cyberpunk Anime Streaming Platform
      </footer>
    </div>
  );
}
