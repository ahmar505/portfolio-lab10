import { useEffect, useState } from "react"
import { Card } from "./Card"

const LIMIT = 4

export function Skills({ heading }) {
  const [skills, setSkills] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [showAll, setShowAll] = useState(false)

  // Runs once after the first render
  useEffect(() => {
    async function loadSkills() {
      try {
        const response = await fetch(`${import.meta.env.BASE_URL}skills.json`)
        if (!response.ok) throw new Error(`Request failed: ${response.status}`)
        const data = await response.json()
        setSkills(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadSkills()
  }, [])

  function toggleShowMore() {
    setShowAll((previous) => !previous)
  }

  const visibleSkills = showAll ? skills : skills.slice(0, LIMIT)

  return (
    <section id="skills" className="mx-auto max-w-5xl px-6 py-16">
      <h2 className="mb-10 text-center text-3xl font-bold">{heading}</h2>

      {loading && <p className="text-center">Loading skills...</p>}
      {error && <p className="text-center text-red-600">{error}</p>}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {visibleSkills.map((skill) => (
          <Card
            key={skill.id}
            icon={skill.icon}
            title={skill.title}
            category={skill.category}
            level={skill.level}
            text={skill.text}
          />
        ))}
      </div>

      {skills.length > LIMIT && (
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={toggleShowMore}
            className="cursor-pointer rounded-full bg-teal-600 px-6 py-3 font-semibold text-white hover:bg-teal-700"
          >
            {showAll ? "Show Less" : "Show More"}
          </button>
        </div>
      )}
    </section>
  )
}
