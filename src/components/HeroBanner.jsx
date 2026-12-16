export function HeroBanner({ profile }) {
  return (
    <section id="home" className="bg-gradient-to-br from-slate-900 to-teal-800 px-6 py-24 text-center text-white">
      <p className="text-teal-300">Roll No: {profile.rollNo}</p>
      <h2 className="mt-2 text-4xl font-bold sm:text-5xl">Hi, I'm {profile.name}</h2>
      <h3 className="mt-3 text-2xl">{profile.title}</h3>
      <p className="mx-auto mt-4 max-w-xl text-slate-200">{profile.intro}</p>
      <a href="#skills" className="mt-8 inline-block rounded-full bg-teal-400 px-6 py-3 font-semibold text-slate-900 hover:bg-teal-300">
        {profile.buttonText}
      </a>
    </section>
  )
}
