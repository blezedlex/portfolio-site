import { useState } from "react";

const EMPTY = { name: "", email: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.email.includes("@")) next.email = "Please enter a valid email.";
    if (form.message.trim().length < 10)
      next.message = "Please write at least 10 characters.";
    setErrors(next);
    if (Object.keys(next).length === 0) {
      setSent(true);
      setForm(EMPTY);
    }
  }

  return (
    <section id="contact" className="py-12">
      <h2 className="text-2xl font-bold">Contact</h2>
      <form className="max-w-md w-full" onSubmit={handleSubmit}>
        <label htmlFor="name" className="block text-sm font-medium p-1 mt-4">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          value={form.name}
          onChange={handleChange}
          className="mt-1 w-full border rounded-lg px-3 py-1 mt-4"
        />
        {errors.name && (
          <p className="text-sm text-red-600 dark:text-blue-300 mt-1">
            {errors.name}
          </p>
        )}
        <label htmlFor="email" className="block text-sm font-medium p-1">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          className=" w-full border rounded-lg px-3 py-1 mt-3"
        />
        {errors.email && (
          <p className="text-sm text-red-600 dark:text-blue-300 mt-1">
            {errors.email}
          </p>
        )}
        <label htmlFor="message" className="block text-sm font-medium p-1 mt-4">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={form.message}
          onChange={handleChange}
          className="mt-1 w-full border rounded-lg px-3 py-1"
        />
        {errors.message && (
          <p className="text-sm text-red-600 dark:text-blue-300 mt-1">
            {errors.message}
          </p>
        )}
        <button
          type="submit"
          className="bg-primary text-white border p-3 rounded-lg mt-4"
        >
          Submit
        </button>
        {sent && (
          <p className="text-green-600 mt-3">Thank you! I will reply soon.</p>
        )}
      </form>
    </section>
  );
}
