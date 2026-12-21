
export default function StickyCallButton({
  phone = "+61000000000",
  label = "Call Us",
}) {
  return (
    <a
      href={`tel:${phone}`}
      aria-label={label}
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-green-600 px-5 py-3 font-semibold text-white shadow-lg transition hover:bg-green-700"
    >
      <span aria-hidden="true">☎</span>
      {label}
    </a>
  );
}
