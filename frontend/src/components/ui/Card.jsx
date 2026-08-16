const Card = ({ children, className = "" }) => {
  return (
    <div
      className={`bg-slate-800/70 backdrop-blur-lg border border-slate-700 rounded-2xl shadow-xl p-6 ${className}`}
    >
      {children}
    </div>
  );
};

export default Card;