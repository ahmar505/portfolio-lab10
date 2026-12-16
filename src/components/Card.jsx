import { Blocks, Braces, Code, Database, GitBranch, Palette, Smartphone, Zap } from "lucide-react"

const icons = { code: Code, braces: Braces, blocks: Blocks, palette: Palette, git: GitBranch, phone: Smartphone, zap: Zap, database: Database }

export function Card({ icon, title, category, level, text }) {
  const Icon = icons[icon] ?? Code
  return (
    <article className="rounded-2xl bg-white p-6 shadow transition hover:-translate-y-1 hover:shadow-lg">
      <Icon className="h-9 w-9 text-teal-600" />
      <h3 className="mt-4 text-lg font-bold">{title}</h3>
      <p className="text-sm font-medium text-teal-700">{category} · {level}</p>
      <p className="mt-2 text-slate-600">{text}</p>
    </article>
  )
}
