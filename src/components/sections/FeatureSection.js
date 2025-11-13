export default function FeatureSection({
  img,
  title,
  description,
  reverse,
  className = "",
}) {
  return (
    <section className={`max-w-8xl ${className}`}>
      <div
        className={`px-6 py-16 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center ${
          reverse ? "direction-rtl" : "direction-ltr"
        }`}
      >
        <img src={img} alt={title} className="rounded-lg shadow-md" />
        <div>
          <h2 className="text-3xl font-bold mb-4 text-black">{title}</h2>
          <p className="text-body">{description}</p>
        </div>
      </div>
    </section>
  );
}
