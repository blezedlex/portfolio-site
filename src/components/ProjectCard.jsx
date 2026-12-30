export default function ProjectCard({ title, tag, description }) {
  return (
    <article className="border border-gray-600 dark:border-gray-200 rounded-xl p-5">
      <span className="text-xs font-medium text-primary dark:text-gray-300">
        {tag}
      </span>
      <h3 className="mt-1 text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-gray-600 dark:text-gray-300 text-sm">
        {description}
      </p>
    </article>
  );
}
