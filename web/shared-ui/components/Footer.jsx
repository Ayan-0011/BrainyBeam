
export default function Footer({
  brand = "Guildford",
  description = "Quality service you can trust.",
  abn = "ABN: Add your registered ABN",
  address = "Add registered business address",
  year = new Date().getFullYear(),
}) {
  return (
    <footer className="bg-slate-950 px-5 py-12 text-white">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
        <div>
          <h2 className="text-2xl font-bold">{brand}</h2>
          <p className="mt-3 max-w-sm text-sm leading-6 text-slate-400">
            {description}
          </p>
        </div>

        <div>
          <h3 className="font-semibold">Quick Links</h3>
          <div className="mt-4 flex flex-col gap-3 text-sm text-slate-400">
            <a href="/" className="hover:text-white">Home</a>
            <a href="/about" className="hover:text-white">About</a>
            <a href="/services" className="hover:text-white">Services</a>
            <a href="/contact" className="hover:text-white">Contact</a>
          </div>
        </div>

        <div>
          <h3 className="font-semibold">Business Details</h3>
          <p className="mt-4 text-sm text-slate-400">{abn}</p>
          <p className="mt-2 text-sm text-slate-400">{address}</p>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-slate-800 pt-6 text-center text-sm text-slate-500">
        © {year} {brand}. All rights reserved.
      </div>
    </footer>
  );
}
