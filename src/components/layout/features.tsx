const features = [
  {
    title: "Anonymous Reporting",
    description:
      "Submit reports without creating an account. Your identity remains protected.",
  },
  {
    title: "AI Powered Protection",
    description:
      "Automatically detect sensitive information and classify report urgency.",
  },
  {
    title: "Secure Communication",
    description:
      "Continue conversations with administrators while staying anonymous.",
  },
];

export default function Features() {
  return (
    <section className="bg-neutral-50 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-6 md:grid-cols-3">
          {features.map((item) => (
            <div
              key={item.title}
              className="
                rounded - 2 xl border bg - white p - 8 "
            >
              <h3
                className="
                text - xl font - semibold "
              >
                {item.title}{" "}
              </h3>

              <p
                className="
                mt - 3 leading - 7 text - neutral - 600 "
              >
                {item.description}{" "}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
