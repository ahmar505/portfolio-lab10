export function Footer({ name, email }) {
  return (
    <footer id="contact" className="bg-slate-900 px-5 py-8 text-center text-slate-300">
      <p>{name}</p>
      <a href={`mailto:${email}`} className="text-teal-300">{email}</a>
    </footer>
  )
}
