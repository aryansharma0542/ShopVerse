import Style from './ContactSupport.module.css';

import { Link } from 'react-router-dom';

function ContactSupport() {

    return (
        <section className={Style.ContactSupport}>

            <div className={Style.SupportIcon}>
                <i className="fa-solid fa-headset"></i>
            </div>

            <h2>Still Have Questions?</h2>

            <p>
                Can't find the answer you're looking for?
                Our friendly support team is here to help you.
            </p>

            <Link to="/contact" className={Style.ContactButton}>
                Contact Us
                <i className="fa-solid fa-arrow-right"></i>
            </Link>

        </section>
    );
}

export default ContactSupport;