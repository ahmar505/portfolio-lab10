export function Header({ name, links }) {
  return (
    <header className="sticky top-0 z-10 bg-slate-900 text-white">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-6 py-4">
        <h1 className="text-xl font-bold">{name}</h1>
        <ul className="flex gap-6">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="hover:text-teal-300">{link.label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
