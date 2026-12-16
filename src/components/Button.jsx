const STYLES = {
  primary: "bg-blue-600 text-white hover:bg-blue-700",
  outline: "border border-blue-600 text-blue-600 hover:bg-blue-50",
};

export default function Button({ href, variant = "primary", children }) {
  return (
    <a
      href={href}
      className={
        "inline-block px-5 py-3 rounded-lg font-medium " + STYLES[variant]
      }
    >
      {children}
    </a>
  );
}
