const SectionTitle = ({ title, subtitle }) => {
  return (
    <div className="mb-10 text-center">
      <h2 className="text-4xl font-bold text-white">
        {title}
      </h2>

      {subtitle && (
        <p className="text-slate-400 mt-3">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionTitle;