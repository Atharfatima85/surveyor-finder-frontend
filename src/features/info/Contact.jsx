const email = import.meta.env.VITE_SUPPORT_EMAIL

export default function Contact() {
  if (!email) return null
  return (
    <section>
      <h2>Contact</h2>
      <p>Write to <a href={`mailto:${email}`}>{email}</a>.</p>
    </section>
  )
}
