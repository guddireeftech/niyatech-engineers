import { COMPANY, asset } from "../data";

const QUICK_LINKS = [
  { label: "Home", href: "#/" },
  { label: "About Us", href: "#/about" },
  { label: "Products", href: "#/products" },
  { label: "Gallery", href: "#/gallery" },
  { label: "Contact Us", href: "#/contact" },
];

const PRODUCT_LINKS = [
  { label: "Continuous Inkjet Printers", href: "#/products/cij" },
  { label: "Thermal Inkjet Printers", href: "#/products/thermal" },
  { label: "Handheld Inkjet Printers", href: "#/products/handheld" },
  { label: "Packaging Machines", href: "#/products/packaging" },
  { label: "Laser Marking Machines", href: "#/products/laser" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-logo">
              <img src={asset("/logo.png")} alt="Niyatech Engineers logo" />
              <div>
                <strong>{COMPANY.name}</strong>
                <div className="footer-contact">
                  {COMPANY.addressOneLine}
                  <br />
                  GST: {COMPANY.gst} &middot; Mo.{" "}
                  <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>
                </div>
              </div>
            </div>
            <p style={{ fontSize: "0.9rem" }}>
              Manufacturer of automatic strapping machines, continuous sealing
              machines and industrial inkjet printers, coding conveyors and
              laser marking systems.
            </p>
            <div className="social-row">
              <a
                href="https://facebook.com/niyatech"
                target="_blank"
                rel="noopener noreferrer"
                title="Facebook"
                aria-label="Facebook"
              >
                f
              </a>
              <a
                href="https://www.youtube.com/@niyatechengineers4139"
                target="_blank"
                rel="noopener noreferrer"
                title="YouTube"
                aria-label="YouTube"
              >
                YT
              </a>
            </div>
          </div>
          <div>
            <h4>Quick Links</h4>
            <ul>
              {QUICK_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Products</h4>
            <ul>
              {PRODUCT_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          &copy; Copyrights Niyatech Engineers 2026. All Rights Reserved by <a href="https://reeftech.in/" target="_blank" rel="noopener noreferrer">reef technologies</a>
        </div>
        {/* <div className="footer-bottom">
          <a
            href="https://reeftech.in/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Design and developed by reef technologies
          </a>
        </div> */}
      </div>
    </footer>
  );
}
