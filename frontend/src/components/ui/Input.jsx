const Input = ({
  label,
  className = "",
  ...props
}) => {
  return (
    <div className="flex flex-col gap-2 w-full">

      {label && (
        <label className="text-slate-300 font-medium">
          {label}
        </label>
      )}

      <input
        {...props}
        className={`
          w-full
          h-14
          bg-slate-800
          border
          border-slate-700
          rounded-xl
          px-4
          text-white
          placeholder:text-slate-400
          outline-none
          transition-all
          duration-300
          focus:border-cyan-400
          focus:ring-2
          focus:ring-cyan-400/30
          ${className}
        `}
      />

    </div>
  );
};

export default Input;