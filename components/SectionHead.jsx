export default function SectionHead({ num, title }) {
  return (
    <div className="sec-head">
      <span className="num">{num}</span>
      <h2>{title}</h2>
    </div>
  );
}
