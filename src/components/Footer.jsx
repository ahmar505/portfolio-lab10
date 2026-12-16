const year = new Date().getFullYear()

export function Footer({ name, email }) {
  return (
    <footer id="contact" className="bg-slate-900 px-6 py-8 text-center text-slate-300">
      <p>Contact: <a href={`mailto:${email}`} className="text-teal-300">{email}</a></p>
      <p className="mt-2 text-sm">© {year} {name}. All rights reserved.</p>
    </footer>
  )
}
