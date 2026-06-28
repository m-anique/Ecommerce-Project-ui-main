function Button({ text, onClick, type = "primary", fullWidth = false }) {
  const base = "py-2 px-6 rounded-lg font-semibold transition duration-200 text-sm";
const styles = {
  primary:
    "bg-sky-500 text-white hover:bg-sky-600",

  outline:
    "border-2 border-sky-500 text-sky-500 hover:bg-sky-500 hover:text-white",
};
  const width = fullWidth ? "w-full" : "";

  return (
    <button onClick={onClick} className={`${base} ${styles[type]} ${width}`}>
      {text}
    </button>
  );
}

export default Button;