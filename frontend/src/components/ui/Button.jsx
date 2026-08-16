const Button = ({
  children,
  variant = "primary",
  className = "",
  ...props
}) => {

  const styles = {
    primary:
      "bg-cyan-500 hover:bg-cyan-400 text-white",

    secondary:
      "bg-slate-800 border border-slate-600 hover:bg-slate-700 text-white",
  };

  return (
    <button
      className={`
      ${styles[variant]}
      px-8
      py-3
      rounded-xl
      text-base
      font-semibold
      shadow-lg
      hover:scale-105
      duration-300
      ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;