export default function Footer() {
  return (
    <footer
      className="
border-t
py-8
"
    >
      <div
        className="
mx-auto
max-w-7xl
px-6
text-sm
text-neutral-500
"
      >
        © {new Date().getFullYear()} SvaraAman. Anonymous reporting platform.
      </div>
    </footer>
  );
}
