import { useEffect, useState } from "react"

const LIMIT = 4

const field =
  "rounded-lg border border-slate-300 bg-white px-4 py-2 text-slate-900 " +
  "focus:outline-none focus:ring-2 focus:ring-teal-500"

function CourseCard({ course }) {
  return (
    <article className="flex w-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-sm transition hover:border-teal-500 hover:shadow-lg sm:w-64">
      <header className="flex items-center justify-between bg-slate-900 px-5 py-3 text-white">
        <span className="font-semibold">{course.code}</span>
        <span className="rounded-full bg-teal-400 px-3 py-1 text-xs font-bold text-slate-900">
          {course.creditHours} credit hours
        </span>
      </header>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold text-slate-900">{course.title}</h3>
        <p className="mt-1 text-sm text-slate-600">{course.instructor}</p>

        <dl className="mt-auto flex justify-between border-t border-slate-100 pt-4 text-sm">
          <div className="flex gap-1">
            <dt className="text-slate-500">Semester</dt>
            <dd className="font-semibold text-teal-700">{course.semester}</dd>
          </div>
          <div className="flex gap-1">
            <dt className="text-slate-500">Seats</dt>
            <dd className="font-semibold text-slate-900">{course.seats}</dd>
          </div>
        </dl>
      </div>
    </article>
  )
}

export function Skills({ heading }) {
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [showAll, setShowAll] = useState(false)
  const [search, setSearch] = useState("")
  const [credits, setCredits] = useState("all")

  // Runs once after the first render
  useEffect(() => {
    async function loadCourses() {
      try {
        const response = await fetch("http://localhost:4000/api/courses")
        if (!response.ok) throw new Error(`Request failed: ${response.status}`)
        setCourses(await response.json())
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadCourses()
  }, [])

  const query = search.trim().toLowerCase()

  const filtered = courses.filter((course) => {
    const matchesSearch = `${course.title} ${course.code} ${course.instructor}`
      .toLowerCase()
      .includes(query)
    const matchesCredits =
      credits === "all" || course.creditHours === Number(credits)
    return matchesSearch && matchesCredits
  })

  const visible = showAll ? filtered : filtered.slice(0, LIMIT)

  function resetFilters() {
    setSearch("")
    setCredits("all")
    setShowAll(false)
  }

  return (
    <section id="skills" className="mx-auto max-w-6xl px-5 py-14 text-center">
      <h2 className="text-3xl font-bold text-slate-900">{heading}</h2>

      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search courses"
          aria-label="Search courses"
          className={field}
        />
        <select
          value={credits}
          onChange={(e) => setCredits(e.target.value)}
          aria-label="Filter by credit hours"
          className={field}
        >
          <option value="all">All credit hours</option>
          <option value="3">3 credit hours</option>
          <option value="4">4 credit hours</option>
        </select>
        <button
          type="button"
          onClick={resetFilters}
          className="rounded-lg border border-teal-600 px-4 py-2 font-semibold text-teal-700 hover:bg-teal-50"
        >
          Clear filters
        </button>
      </div>

      {loading && <p className="mt-8 text-slate-600">Loading courses...</p>}
      {error && <p className="mt-8 text-red-700">Could not load courses: {error}</p>}
      {!loading && !error && filtered.length === 0 && (
        <p className="mt-8 text-slate-600">
          No courses match. Try another search or clear the filters.
        </p>
      )}

      {/* flex, not grid: StudentListApi defines a global .grid class */}
      <div className="mt-8 flex flex-wrap justify-center gap-5">
        {visible.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>

      {filtered.length > LIMIT && (
        <button
          type="button"
          onClick={() => setShowAll((previous) => !previous)}
          className="mt-8 rounded-full bg-teal-600 px-6 py-2 font-semibold text-white hover:bg-teal-700"
        >
          {showAll ? "Show less" : "Show more"}
        </button>
      )}
    </section>
  )
}
