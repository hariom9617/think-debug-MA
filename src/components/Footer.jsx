import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");

  function handleSubscribe(e) {
    e.preventDefault();
    setEmail("");
  }

  function scrollTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <>
      <section className="newsletter">
        <div className="newsletter-inner">
          <div className="newsletter-text">
            <h3 className="newsletter-title">Join Our Newsletter</h3>
          </div>

          <form className="newsletter-form" onSubmit={handleSubscribe}>
            <div className="newsletter-input-wrap">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path
                  d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
                  stroke="#888"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <polyline
                  points="22,6 12,13 2,6"
                  stroke="#888"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <input
                type="email"
                placeholder="Enter Your Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="newsletter-btn">
              Subscribe &rarr;
            </button>
          </form>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <div className="footer-logo">
              <img src="/logo.png" alt="Logo" className="logo-img" />
            </div>
            <p>69 Selous Ave, Harare, Zimbabwe</p>
            <p>Support(+263) 03 0000052</p>
            <br />
            <p>info@demo.com</p>
          </div>

          <div className="footer-col">
            <h4 className="footer-col-title">Help Center</h4>
            <ul className="footer-links">
              <li>
                <a href="#">FAQ</a>
              </li>
              <li>
                <a href="#">About E-Commerce</a>
              </li>
              <li>
                <a href="#">Support Tickets</a>
              </li>
              <li>
                <a href="#">Contact Us</a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-col-title">Quick Links</h4>
            <ul className="footer-links">
              <li>
                <a href="#">Become A Supplier</a>
              </li>
              <li>
                <a href="#">Track Order</a>
              </li>
              <li>
                <a href="#">Services &amp; Membership</a>
              </li>
              <li>
                <a href="#">Help &amp; Community</a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-col-title">Buy On E-Commerce</h4>
            <ul className="footer-links">
              <li>
                <a href="#">Terms &amp; Conditions</a>
              </li>
              <li>
                <a href="#">Privacy &amp; Rules</a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-col-title">Download App</h4>
            <div className="app-btns">
              <a href="#" className="app-btn">
                GET IT ON
                <br />
                <strong>Google Play</strong>
                <svg
                  width="18"
                  height="18"
                  xmlns="http://www.w3.org/2000/svg"
                  shape-rendering="geometricPrecision"
                  text-rendering="geometricPrecision"
                  image-rendering="optimizeQuality"
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  viewBox="0 0 466 511.98"
                >
                  <g id="Layer_x0020_1">
                    <path
                      fill="#EA4335"
                      fill-rule="nonzero"
                      d="M199.9 237.8l-198.5 232.37c7.22,24.57 30.16,41.81 55.8,41.81 11.16,0 20.93,-2.79 29.3,-8.37l0 0 244.16 -139.46 -130.76 -126.35z"
                    />
                    <path
                      fill="#FBBC04"
                      fill-rule="nonzero"
                      d="M433.91 205.1l0 0 -104.65 -60 -111.61 110.22 113.01 108.83 104.64 -58.6c18.14,-9.77 30.7,-29.3 30.7,-50.23 -1.4,-20.93 -13.95,-40.46 -32.09,-50.22z"
                    />
                    <path
                      fill="#34A853"
                      fill-rule="nonzero"
                      d="M199.42 273.45l129.85 -128.35 -241.37 -136.73c-8.37,-5.58 -19.54,-8.37 -30.7,-8.37 -26.5,0 -50.22,18.14 -55.8,41.86 0,0 0,0 0,0l198.02 231.59z"
                    />
                    <path
                      fill="#4285F4"
                      fill-rule="nonzero"
                      d="M1.39 41.86c-1.39,4.18 -1.39,9.77 -1.39,15.34l0 397.64c0,5.57 0,9.76 1.4,15.34l216.27 -214.86 -216.28 -213.46z"
                    />
                  </g>
                </svg>
              </a>
              <a href="#" className="app-btn">
                Download on the
                <br />
                <strong>App Store</strong>
                <svg
                  fill="#000000"
                  width="18"
                  height="18"
                  viewBox="-52.01 0 560.035 560.035"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M380.844 297.529c.787 84.752 74.349 112.955 75.164 113.314-.622 1.988-11.754 40.191-38.756 79.652-23.343 34.117-47.568 68.107-85.731 68.811-37.499.691-49.557-22.236-92.429-22.236-42.859 0-56.256 21.533-91.753 22.928-36.837 1.395-64.889-36.891-88.424-70.883-48.093-69.53-84.846-196.475-35.496-282.165 24.516-42.554 68.328-69.501 115.882-70.192 36.173-.69 70.315 24.336 92.429 24.336 22.1 0 63.59-30.096 107.208-25.676 18.26.76 69.517 7.376 102.429 55.552-2.652 1.644-61.159 35.704-60.523 106.559M310.369 89.418C329.926 65.745 343.089 32.79 339.498 0 311.308 1.133 277.22 18.785 257 42.445c-18.121 20.952-33.991 54.487-29.709 86.628 31.421 2.431 63.52-15.967 83.078-39.655" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>

      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <span>&#169;2021 E-Commerce All Rights Reserved</span>
          <div className="footer-social">
            <span>Stay Connected :</span>
            {["f", "t", "in", "p"].map((icon) => (
              <a key={icon} href="#" className="social-icon">
                {icon}
              </a>
            ))}
          </div>
        </div>
        <button
          className="scroll-top"
          onClick={scrollTop}
          aria-label="Scroll to top"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <polyline
              points="18 15 12 9 6 15"
              stroke="#fff"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </>
  );
}
