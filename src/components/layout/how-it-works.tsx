const steps = [
  {
    number: "01",
    title: "Submit Report",
    description: "Describe what happened and upload evidence if available.",
  },
  {
    number: "02",
    title: "Receive Secure Access",
    description:
      "You receive a pseudonym and authentication code to track your report.",
  },
  {
    number: "03",
    title: "Get Support",
    description:
      "Communicate with administrators while keeping your identity private.",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-6">
        <h2
          className="
text-3xl
font-bold
"
        >
          How SvaraAman Works
        </h2>

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {steps.map((step) => (
            <div key={step.number}>
              <div
                className="
text-4xl
font-bold
text-[#6E8567]
"
              >
                {step.number}
              </div>

              <h3 className="mt-4 text-xl font-semibold">{step.title}</h3>

              <p className="mt-3 text-neutral-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
