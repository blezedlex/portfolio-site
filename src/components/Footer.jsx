export default function Footer({ name }) {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-gray-200 p-4 text-center text-sm text-gray-500 dark:text-gray-300">
      © {year} {name}
    </footer>
  );
}
