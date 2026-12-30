export default function SectionHead({ title, text, delay }) {
  return (
    <div className="section-head" data-fx="reveal" data-fx-delay={delay || undefined}>
      <h2>{title}</h2>
      {text ? <p>{text}</p> : null}
    </div>
  )
}
