import { ContactForm } from "./contact-form";
import { ContactSheet } from "./contact-sheet";

// The closing block. Wide screens: details on the left, the form on the
// right. Phones: details and one button; the form opens over the page. The
// form is always in the page itself, so it also shows when the script that
// opens it has not run.
export function Contact() {
  return (
    <section id="contact" className="bd k-white cont">
      <div className="in">
        <div className="cta k-cyan">
          <div className="cta-info">
            <h2>Get in touch.</h2>

            <dl>
              <div>
                <dt>Email</dt>
                <dd>
                  <a href="mailto:hello@cpxi-asia.com">hello@cpxi-asia.com</a>
                </dd>
              </div>
              <div>
                <dt>LinkedIn</dt>
                <dd>
                  <a href="https://www.linkedin.com/company/cpxi-asia/" target="_blank" rel="noopener noreferrer">
                    linkedin.com/company/cpxi-asia
                  </a>
                </dd>
              </div>
            </dl>

            <a href="#contact" className="send sheet-open">
              Get in touch
            </a>
          </div>

          <ContactSheet>
            <ContactForm formId="contact" />
          </ContactSheet>
        </div>
      </div>
    </section>
  );
}
