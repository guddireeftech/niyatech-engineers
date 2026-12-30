export default function PageHero({ title, text, size = '' }) {
  return (
    <section className={'hero page-hero' + (size ? ' page-hero--' + size : '')}>
      <div className="container page-hero-inner">
        <h1 data-fx="reveal">{title}</h1>
        <p data-fx="reveal" data-fx-delay="0.1s">
          {text}
        </p>
      </div>
    </section>
  )
}
