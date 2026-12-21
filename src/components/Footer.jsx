import {
  BriefcaseBusiness,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Truck,
  ShieldCheck,
  Leaf,
} from "lucide-react";

export default function Footer() {
  const pageLinks = [
    { label: "Home", href: "#" },
    { label: "All Products", href: "#products" },
    { label: "Offers", href: "#offers" },
    { label: "FAQs", href: "#faqs" },
  ];

  const companyLinks = [
    { label: "About Us", href: "#about" },
    { label: "Careers", href: "#careers" },
    { label: "Contact Us", href: "#contact" },
    { label: "Privacy Policy", href: "#privacy" },
  ];

  const locations = [
    "Bhosari",
    "Hinjewadi",
    "Kothrud",
    "Wakad",
    "Viman Nagar",
    "Baner",
  ];

  return (
    <footer id="contact" className="bg-slate-950 text-slate-300 mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-10 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <Truck className="w-7 h-7 text-green-400 shrink-0" />
            <div>
              <h4 className="font-bold text-sm text-white">
                Express 30-Min Delivery
              </h4>
              <p className="text-xs text-slate-400">
                Free delivery on orders above ₹299
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Leaf className="w-7 h-7 text-green-400 shrink-0" />
            <div>
              <h4 className="font-bold text-sm text-white">
                Farm Fresh Quality
              </h4>
              <p className="text-xs text-slate-400">
                Handpicked fruits, veggies & staples
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-7 h-7 text-green-400 shrink-0" />
            <div>
              <h4 className="font-bold text-sm text-white">
                100% Secure Checkout
              </h4>
              <p className="text-xs text-slate-400">
                UPI, Cards, and Cash on Delivery
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 py-10">
          <section id="about">
            <h3 className="text-xl font-bold text-white">MR MART</h3>
            <p className="mt-3 text-sm leading-6 text-slate-400">
              Your trusted neighbourhood smart mart for fresh groceries,
              everyday essentials, and fast delivery across Pune.
            </p>
            <div className="flex items-center gap-3 mt-5">
              <a
                href="#"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full border border-slate-700 flex items-center justify-center hover:bg-green-600 hover:border-green-600 hover:text-white transition"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-full border border-slate-700 flex items-center justify-center hover:bg-green-600 hover:border-green-600 hover:text-white transition"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </section>

          <section>
            <h4 className="font-semibold text-white">Pages</h4>
            <ul className="mt-4 space-y-3 text-sm">
              {pageLinks.map((link) => (
                <li key={link.label}>
                  <a className="hover:text-green-400 transition" href={link.href}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h4 className="font-semibold text-white">Company</h4>
            <ul className="mt-4 space-y-3 text-sm">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <a className="hover:text-green-400 transition" href={link.href}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h4 className="font-semibold text-white">Contact Us</h4>
            <div className="mt-4 space-y-3 text-sm">
              <a
                className="flex items-start gap-2 hover:text-green-400 transition"
                href="mailto:support@mrmart.in"
              >
                <Mail className="w-4 h-4 mt-0.5 shrink-0" />
                support@mrmart.in
              </a>
              <a
                className="flex items-start gap-2 hover:text-green-400 transition"
                href="tel:+919000000000"
              >
                <Phone className="w-4 h-4 mt-0.5 shrink-0" />
                +91 90000 00000
              </a>
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-green-400" />
                Pune, Maharashtra, India
              </p>
            </div>
          </section>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-8 py-8 border-t border-slate-800">
          <section>
            <h4 className="font-semibold text-white">We Deliver In</h4>
            <div className="mt-4 flex flex-wrap gap-2">
              {locations.map((location) => (
                <span
                  key={location}
                  className="rounded-full border border-slate-700 px-3 py-1.5 text-xs text-slate-300"
                >
                  {location}
                </span>
              ))}
            </div>
            <a
              id="careers"
              href="mailto:careers@mrmart.in"
              className="mt-5 inline-flex items-center gap-2 text-sm text-green-400 hover:text-green-300"
            >
              <BriefcaseBusiness className="w-4 h-4" />
              Explore Careers
            </a>
          </section>

          <section aria-label="MR MART Pune location">
            <iframe
              title="MR MART delivery locations in Pune"
              src="https://www.google.com/maps?q=Pune%2C%20Maharashtra%2C%20India&output=embed"
              className="h-52 w-full rounded-xl border border-slate-700"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </section>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 border-t border-slate-800 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} MR MART. All rights reserved.</p>
          <p>Fresh groceries, delivered smartly.</p>
        </div>
      </div>
    </footer>
  );
}
