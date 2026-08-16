const Badge = ({ text }) => {
  return (
    <span className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-400 text-sm">
      {text}
    </span>
  );
};

export default Badge;