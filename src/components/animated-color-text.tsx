type AnimatedColorTextProps = {
  text: string;
};

export function AnimatedColorText({ text }: AnimatedColorTextProps) {
  return (
    <span className="animated-color-text">
      <span className="animated-color-accessible">{text}</span>
      <span className="animated-color-visual" aria-hidden="true">
        {Array.from(text).map((character, index) => (
          character === " " ? (
            <span className="animated-color-space" key={index}>{"\u00a0"}</span>
          ) : (
            <span
              className="animated-color-letter"
              key={index}
              style={{ animationDelay: `${index * 60}ms` }}
            >
              {character}
            </span>
          )
        ))}
      </span>
    </span>
  );
}
