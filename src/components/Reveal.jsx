import useReveal from "../hooks/useReveal";

/**
 * Wrap any block to fade/slide it in as it scrolls into view.
 * <Reveal delay={2}><Card /></Reveal>
 */
export default function Reveal({ as: Tag = "div", delay = 0, className = "", children, ...rest }) {
  const [ref, visible] = useReveal();
  const delayClass = delay ? `delay-${delay}` : "";
  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? "is-visible" : ""} ${delayClass} ${className}`.trim()}
      {...rest}
    >
      {children}
    </Tag>
  );
}
