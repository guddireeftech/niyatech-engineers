export default function CtaBand({ title, text, primary, secondary }) {
  return (
    <div className="cta-band" data-fx="zoom">
      <h2>{title}</h2>
      {text ? <p>{text}</p> : null}
      <div className="cta-actions">
        {primary ? (
          <a href={primary.href} className="btn btn--primary">
            {primary.label}
          </a>
        ) : null}
        {secondary ? (
          <a href={secondary.href} className="btn btn--ghost">
            {secondary.label}
          </a>
        ) : null}
      </div>
    </div>
  )
}
