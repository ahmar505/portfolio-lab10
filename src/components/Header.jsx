export function Header({ name, links }) {
  return (
    <header className="sticky top-0 z-10 bg-slate-900 text-white">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-5 py-4">
        <span className="text-lg font-bold">{name}</span>
        <div className="flex gap-5 text-sm">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="hover:text-teal-300">
              {link.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  )
}
