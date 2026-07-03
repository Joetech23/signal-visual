const items = ["VIDEO PRODUCTION", "POST-PRODUCTION", "LIVESTREAM", "SOCIAL CONTENT"];

function Strip() {
  return (
    <span className="stretch-118 pr-12 text-[15px] font-extrabold tracking-[.18em] text-paper/[.85]">
      {items.map((item) => (
        <span key={item}>
          {item}
          {"  "}
          <span className="text-signal">●</span>
          {"  "}
        </span>
      ))}
    </span>
  );
}

export default function Marquee() {
  return (
    <div className="overflow-hidden whitespace-nowrap border-y border-paper/10 bg-panel py-[18px]">
      <div className="inline-flex animate-marquee">
        <Strip />
        <Strip />
      </div>
    </div>
  );
}
