export default function Card({ children }) {
  return (
    <div className="p-6 rounded-xl border-2 border-white bg-gray-700">
      {children}
    </div>
  );
}
