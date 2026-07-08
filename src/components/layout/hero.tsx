import Link from "next/link";


export default function Hero() {

  return (
    <section className="relative overflow-hidden">

      <div className="mx-auto max-w-7xl px-6 py-24 lg:flex lg:items-center lg:gap-16">

        <div className="max-w-2xl">


          <span
            className="
            inline-flex
            rounded-full
            bg-[#E8EFE5]
            px-4
            py-2
            text-sm
            font-medium
            text-[#51634B]
            "
          >
            Anonymous Safety Reporting Platform
          </span>


          <h1
            className="
            mt-8
            text-5xl
            font-bold
            tracking-tight
            text-neutral-900
            lg:text-6xl
            "
          >
            Speak Up Safely.
            <br />

            Your Voice
            <span className="text-[#6E8567]">
              {" "}Matters.
            </span>

          </h1>


          <p
            className="
            mt-6
            text-lg
            leading-8
            text-neutral-600
            "
          >
            Report cyberbullying, harassment, threats, and online abuse
            anonymously. SvaraAman protects your identity while helping
            administrators respond faster with AI-powered analysis.
          </p>


          <div className="mt-10 flex flex-wrap gap-4">


            <Link
              href="/report/create"
              className="
              rounded-xl
              bg-[#6E8567]
              px-6
              py-3
              font-semibold
              text-white
              transition
              hover:bg-[#5c7355]
              "
            >
              Submit Anonymous Report
            </Link>


            <Link
              href="/report/status"
              className="
              rounded-xl
              border
              border-neutral-300
              px-6
              py-3
              font-semibold
              text-neutral-700
              transition
              hover:bg-neutral-50
              "
            >
              Track Report
            </Link>


          </div>

        </div>



        <div
          className="
          mt-14
          flex
          justify-center
          lg:mt-0
          "
        >

          <div
            className="
            w-full
            max-w-md
            rounded-3xl
            border
            bg-neutral-50
            p-8
            shadow-sm
            "
          >

            <div className="space-y-5">


              <div
                className="
                rounded-2xl
                bg-white
                p-5
                shadow-sm
                "
              >

                <p className="text-sm text-neutral-500">
                  Reporter Identity
                </p>

                <p className="mt-2 font-semibold">
                  Anonymous Protected
                </p>

              </div>



              <div
                className="
                rounded-2xl
                bg-white
                p-5
                shadow-sm
                "
              >

                <p className="text-sm text-neutral-500">
                  AI Analysis
                </p>

                <p className="mt-2 font-semibold">
                  PII Redaction + Smart Triage
                </p>

              </div>



              <div
                className="
                rounded-2xl
                bg-white
                p-5
                shadow-sm
                "
              >

                <p className="text-sm text-neutral-500">
                  Communication
                </p>

                <p className="mt-2 font-semibold">
                  Secure Anonymous Chat
                </p>

              </div>


            </div>


          </div>


        </div>


      </div>


    </section>
  );
}