export default function Marquee({
  items,
  className = "bg-peach text-ink",
}: {
  items: string[];
  className?: string;
}) {
  const row = [...items, ...items];
  return (
    <div
      className={`overflow-hidden border-y-3 border-ink py-3 ${className}`}
    >
      <div className="flex w-max animate-marquee gap-8 whitespace-nowrap">
        {row.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-8 text-lg font-bold uppercase tracking-wide"
          >
            {item}
            <span aria-hidden className="text-2xl">
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
