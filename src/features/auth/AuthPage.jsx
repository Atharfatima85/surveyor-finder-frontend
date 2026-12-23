/** The card in the middle of the screen that signing in, signing up and the codes share. */
export default function AuthPage({ title, intro, children }) {
  return (
    <div className="m-auto flex w-full justify-center">
      <div className="login-card-container">
        <div className="login-header">
          <div className="login-brand-icon"><span aria-hidden>📍</span></div>
          <span className="login-eyebrow">London RICS surveyors</span>
          <h1 className="login-title">{title}</h1>
          {intro && <p className="login-subtitle max-w-full wrap-break-word">{intro}</p>}
        </div>
        {children}
      </div>
    </div>
  )
}
