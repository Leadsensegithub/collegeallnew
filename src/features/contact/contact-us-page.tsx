import { ArrowRight, Check, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";

import { CONTACT_INFO, CONTACT_WHY_ITEMS } from "./contact-data";
import { ContactEnquiryForm } from "./contact-enquiry-form";
import "./contact-us-page.css";

export function ContactUsPage() {
  return (
    <div className="flex min-h-full flex-col">
      <Header currentPath="/contact-us/" />

      <main className="ct-page-main flex-1">
        {/* 1. CENTERED HEADER */}
        <header className="ct-header">
          <span className="ct-pill">
            <MessageCircle aria-hidden="true" className="ct-pill-icon" strokeWidth={2.2} />
            <span>GET IN TOUCH</span>
          </span>

          <h1 className="ct-hero-title">
            Contact{" "}
            <span className="ct-hero-title-accent">
              Us
              <svg
                aria-hidden="true"
                viewBox="0 0 92 14"
                fill="none"
                preserveAspectRatio="none"
                className="ct-hero-underline"
              >
                <path
                  d="M3 10.5 C26 2.5, 64 2.5, 89 9.5"
                  stroke="#fbbf1d"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="ct-hero-sub">
            Get in touch with our counselling team for guidance on universities, courses,
            scholarships and admissions.
          </p>
        </header>

        {/* 2. SPLIT CARD */}
        <section aria-label="Contact information and enquiry form" className="ct-split-wrap">
          <div className="ct-split-card">
            {/* Left Blue Info Panel */}
            <aside aria-labelledby="ct-info-heading" className="ct-blue-panel">
              <div aria-hidden="true" className="ct-panel-circle ct-panel-circle-top" />
              <div aria-hidden="true" className="ct-panel-circle ct-panel-circle-bottom" />

              <div className="ct-panel-content">
                <h2 id="ct-info-heading" className="ct-panel-title">
                  Contact Information
                </h2>
                <p className="ct-panel-sub">Reach our counselling team the way that suits you.</p>

                <ul className="ct-panel-rows">
                  <li>
                    <a href={CONTACT_INFO.phoneHref} className="ct-panel-row is-link">
                      <span aria-hidden="true" className="ct-panel-tile">
                        <Phone className="ct-panel-tile-icon" strokeWidth={1.9} />
                      </span>
                      <div className="ct-panel-row-copy">
                        <span className="ct-panel-label">Call Us</span>
                        <span className="ct-panel-value">{CONTACT_INFO.phoneDisplay}</span>
                      </div>
                    </a>
                  </li>

                  <li>
                    <a href={CONTACT_INFO.emailHref} className="ct-panel-row is-link">
                      <span aria-hidden="true" className="ct-panel-tile">
                        <Mail className="ct-panel-tile-icon" strokeWidth={1.9} />
                      </span>
                      <div className="ct-panel-row-copy">
                        <span className="ct-panel-label">Email Us</span>
                        <span className="ct-panel-value">{CONTACT_INFO.emailDisplay}</span>
                      </div>
                    </a>
                  </li>

                  <li>
                    <div className="ct-panel-row">
                      <span aria-hidden="true" className="ct-panel-tile">
                        <Clock className="ct-panel-tile-icon" strokeWidth={1.9} />
                      </span>
                      <div className="ct-panel-row-copy">
                        <span className="ct-panel-label">Working Hours</span>
                        <span className="ct-panel-value">{CONTACT_INFO.workingHoursDisplay}</span>
                      </div>
                    </div>
                  </li>

                  <li className="ct-panel-office-row">
                    <div className="ct-panel-row">
                      <span aria-hidden="true" className="ct-panel-tile">
                        <MapPin className="ct-panel-tile-icon" strokeWidth={1.9} />
                      </span>
                      <div className="ct-panel-row-copy">
                        <span className="ct-panel-label">Visit Our Office</span>
                        <span className="ct-panel-value">{CONTACT_INFO.officeSummary}</span>
                      </div>
                    </div>
                  </li>
                </ul>

                <div className="ct-panel-why">
                  <p className="ct-panel-why-title">Why connect with us?</p>
                  <ul className="ct-panel-why-list">
                    {CONTACT_WHY_ITEMS.map((item) => (
                      <li key={item} className="ct-panel-why-item">
                        <Check aria-hidden="true" className="ct-panel-check" strokeWidth={2.8} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </aside>

            {/* Right Form Area */}
            <div className="ct-form-area">
              <ContactEnquiryForm />
            </div>
          </div>
        </section>

        {/* 3. VISIT OUR OFFICE BAR */}
        <section aria-labelledby="ct-office-heading" className="ct-office-wrap">
          <div className="ct-office-bar">
            <svg
              aria-hidden="true"
              viewBox="0 0 520 124"
              preserveAspectRatio="xMaxYMid slice"
              className="ct-office-map-svg"
            >
              <g stroke="#d6e1f5" strokeWidth="2" fill="none">
                <path d="M0 32 H520" />
                <path d="M0 68 H520" />
                <path d="M0 100 H520" />
                <path d="M64 0 V124" />
                <path d="M148 0 V124" />
                <path d="M238 0 V124" />
                <path d="M336 0 V124" />
                <path d="M432 0 V124" />
                <path d="M20 124 L210 0" />
                <path d="M280 124 L470 0" />
              </g>
            </svg>
            <MapPin aria-hidden="true" className="ct-office-deco-pin" strokeWidth={1.8} />

            <div className="ct-office-intro">
              <span aria-hidden="true" className="ct-office-circle">
                <MapPin className="ct-office-pin" strokeWidth={1.9} />
              </span>
              <div>
                <h2 id="ct-office-heading" className="ct-office-title">
                  Visit Our Office
                </h2>
                <p className="ct-office-sub">{CONTACT_INFO.officeSummary}</p>
              </div>
            </div>

            <span aria-hidden="true" className="ct-office-divider" />

            {CONTACT_INFO.mapUrl ? (
              <a
                href={CONTACT_INFO.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ct-office-btn"
              >
                <MapPin aria-hidden="true" className="ct-office-btn-icon" strokeWidth={2} />
                <span>View Location on Google Maps</span>
                <ArrowRight aria-hidden="true" className="ct-office-btn-icon" strokeWidth={2.2} />
              </a>
            ) : (
              <span aria-disabled="true" className="ct-office-btn is-disabled">
                <MapPin aria-hidden="true" className="ct-office-btn-icon" strokeWidth={2} />
                <span>View Location on Google Maps</span>
                <ArrowRight aria-hidden="true" className="ct-office-btn-icon" strokeWidth={2.2} />
              </span>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
