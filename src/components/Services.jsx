import { services } from "../data/services";

export default function Services() {
  return (
    <section id="services" className=" flex justify-center items-center p-3">
      {services.map((service) => (
        <div
          className="bg-primary text-white border border-rose-50 rounded-lg p-3 mr-4"
          key={service.id}
        >
          <h3>{service.title}</h3>
        </div>
      ))}
    </section>
  );
}
