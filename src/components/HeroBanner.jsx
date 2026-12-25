export function HeroBanner({ profile }) {
  return (
    <section id="home" className="bg-gradient-to-br from-slate-900 to-teal-800 px-5 py-20 text-center text-white">
      <p className="text-teal-300">Roll No: {profile.rollNo}</p>
      <h1 className="mt-2 text-4xl font-bold">Hi, I'm {profile.name}</h1>
      <p className="mt-3 text-xl">{profile.role}</p>
      <p className="mx-auto mt-3 max-w-xl text-slate-200">{profile.about}</p>
      <a href="#skills" className="mt-7 inline-block rounded-full bg-teal-400 px-6 py-3 font-semibold text-slate-900">
        View My Courses
      </a>
    </section>
  )
}
