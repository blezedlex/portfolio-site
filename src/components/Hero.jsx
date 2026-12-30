import Button from "./Button";

export default function Hero({ title, subtitle }) {
  return (
    <section id="home" className="py-16 md:py-24 text-center md:text-left">
      <h1 className="text-4xl md:text-6xl font-bold leading-tight">{title}</h1>
      <p className="mt-4 text-lg dark:text-gray-100 text-gray-600 max-w-xl">
        {subtitle}
      </p>
      <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
        <Button href="#contact">Hire me</Button>
        <Button href="#projects" variant="outline">
          See my work
        </Button>
      </div>
    </section>
  );
}
