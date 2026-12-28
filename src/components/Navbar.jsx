export default function Navbar({ name, links, onToggleTheme, isDark }) {
  return (
    <header className="border-b border-gray-200">
      <nav className="max-w-5xl mx-auto flex items-center justify-between p-4">
        <span className="font-bold text-lg">{name}</span>
        <ul className="flex gap-4 text-sm">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="hover:text-blue-600">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label="Switch dark mode"
          className="rounded-lg border px-3 py-1 text-sm"
        >
          {isDark ? "Light" : "Dark"}
        </button>
      </nav>
    </header>
  );
}
