import { useEffect, useState } from "react"

export default function StudentListApi() {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    fetch("http://localhost:4000/api/students")
      .then((response) => {
        if (!response.ok) throw new Error(`API error: ${response.status}`)
        return response.json()
      })
      .then(setStudents)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <section className="mx-auto max-w-5xl px-5 py-14">
      <h2 className="text-center text-3xl font-bold">Student List</h2>
      {loading && <p className="mt-6 text-center">Loading students...</p>}
      {error && <p className="mt-6 text-center text-red-700">{error}</p>}
      <div className="mt-8 flex flex-wrap justify-center gap-5">
        {students.map((s) => (
          <article key={s.id} className="w-full rounded-xl border-t-4 border-indigo-600 bg-white p-5 shadow sm:w-72">
            <span className="text-sm font-semibold text-indigo-700">{s.rollNo}</span>
            <h3 className="my-2 text-xl font-bold">{s.name}</h3>
            <p>Department: {s.department}</p>
            <p>Semester: {s.semester}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
