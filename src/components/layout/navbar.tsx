import Link from "next/link";

export default function Navbar() {
  return (
    <header className="border-b bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2"
        >
          <div
            className="
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-xl
              bg-[#6E8567]
              font-bold
              text-white
            "
          >
            S
          </div>

          <span
            className="
              text-xl
              font-bold
              tracking-tight
              text-neutral-900
            "
          >
            SvaraAman
          </span>
        </Link>


        {/* Desktop Navigation */}
        <div
          className="
            hidden
            items-center
            gap-8
            md:flex
          "
        >

          <Link
            href="#how-it-works"
            className="
              text-sm
              font-medium
              text-neutral-600
              hover:text-neutral-900
            "
          >
            How It Works
          </Link>


          <Link
            href="#safety"
            className="
              text-sm
              font-medium
              text-neutral-600
              hover:text-neutral-900
            "
          >
            Safety
          </Link>


          <Link
            href="/report/status"
            className="
              text-sm
              font-medium
              text-neutral-600
              hover:text-neutral-900
            "
          >
            Track Report
          </Link>


        </div>


        {/* CTA */}
        <div className="flex items-center gap-3">

          <Link
            href="/report"
            className="
              rounded-xl
              bg-[#6E8567]
              px-5
              py-2.5
              text-sm
              font-semibold
              text-white
              transition
              hover:bg-[#5c7355]
            "
          >
            Submit Report
          </Link>

        </div>


      </nav>
    </header>
  );
}