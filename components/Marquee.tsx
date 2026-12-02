const phrases = ["Deep Dish", "Big Bites", "Molten Cheese", "Chicago Street", "Lahore"];

function Row({ reverse = false, tone }: { reverse?: boolean; tone: "ink" | "teal" }) {
  const items = [...phrases, ...phrases, ...phrases];
  const content = (
    <div className="flex shrink-0 items-center">
      {items.map((p, i) => (
        <span key={i} className="flex items-center">
          <span className={`display px-6 text-5xl md:px-10 md:text-7xl ${i % 2 && tone === "ink" ? "outline-text text-paper" : ""}`}>{p}</span>
          <span aria-hidden className={`text-3xl md:text-5xl ${tone === "ink" ? "text-teal" : "text-ink"}`}>
            ✦
          </span>
        </span>
      ))}
    </div>
  );
  return (
    <div className={`marquee overflow-hidden py-5 md:py-7 ${tone === "ink" ? "bg-ink text-paper" : "bg-teal text-ink"}`}>
      <div className={`marquee-track flex w-max ${reverse ? "reverse" : ""}`}>
        {content}
        <div aria-hidden className="flex">{content}</div>
      </div>
    </div>
  );
}

export default function Marquee() {
  return (
    <section aria-label="Deep dish, big bites, molten cheese, Chicago Street, Lahore" className="relative z-10 -my-6 overflow-hidden py-14 md:py-20">
      <div className="-rotate-2 scale-105 shadow-2xl">
        <Row tone="teal" />
      </div>
      <div className="-mt-3 rotate-[1.5deg] scale-105">
        <Row tone="ink" reverse />
      </div>
    </section>
  );
}
