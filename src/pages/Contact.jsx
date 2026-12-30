
import { Mail, Phone, MapPin } from "lucide-react";

function Contact() {

    return (
        <main className="contact-page">

            <div className="contact-heading">
                <h1>Contact Us</h1>
                <p>
                    We'd love to hear from you. Get in touch with us!
                </p>
            </div>

            <section className="contact-card">

                <h2>Let's Connect!</h2>

                <p className="contact-intro">
                    Our team is always ready to help you with
                    your shopping experience.
                </p>

                <div className="contact-details">

                    <div className="contact-item">
                        <span className="contact-icon">
                            <Mail />
                        </span>
                        <div>
                            <h4>Email</h4>
                            <p>support@shopease.com</p>
                        </div>
                    </div>

                    <div className="contact-item">
                        <span className="contact-icon">
                            <Phone />
                        </span>
                        <div>
                            <h4>Phone</h4>
                            <p>+91 98765 43210</p>
                        </div>
                    </div>

                    <div className="contact-item">
                        <span className="contact-icon">
                            <MapPin />
                        </span>
                        <div>
                            <h4>Location</h4>
                            <p>Coimbatore, Tamil Nadu, India</p>
                        </div>
                    </div>

                </div>

            </section>

        </main>
    );
}

export default Contact;
