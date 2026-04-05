export default function Card({ title, value, type }: any) {
  return (
    <div className={`card ${type}`}>
      <p>{title}</p>
      <h2>₹{value}</h2>
    </div>
  );
}
