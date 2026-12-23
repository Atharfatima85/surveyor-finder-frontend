export default function PageHeading({ title, children }) {
  return (
    <div className="mb-8">
      <h1 className="text-3xl leading-tight">{title}</h1>
      {children && <p className="mt-2 max-w-prose text-muted">{children}</p>}
    </div>
  )
}
