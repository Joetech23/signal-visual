/* eslint-disable @next/next/no-img-element */

// The uploaded logo has a lot of black padding, so we zoom + crop it
// the same way the design prototype does (scale + clip-path).
export default function Logo({ size = 40 }: { size?: number }) {
  return (
    <span
      className="relative inline-block shrink-0 overflow-hidden rounded-md"
      style={{ width: size, height: size }}
    >
      <img
        src="/sv-logo.jpg"
        alt="Signal Visuals logo"
        className="h-full w-full object-cover"
        style={{
          transform: "scale(2.4) translateY(4.5%)",
          clipPath: "inset(33% 24% 41% 24%)",
        }}
      />
    </span>
  );
}
