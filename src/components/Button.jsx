const STYLES = {
  primary: "bg-primary text-white hover:bg-primary-hover",
  outline:
    "border border-primary text-primary dark:border-white dark:text-gray-100 dark:hover:text-gray-600 hover:bg-tag",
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
