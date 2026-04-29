const Footer = () => {
    return (
        <footer className="footer" itemScope itemType="https://schema.org/Organization">
            <div className="footer__container">
                <div className="footer__left">
                    <span className="footer__agency-name" itemProp="name">BlogSpace</span>
                    
                    <div className="footer__contact-info">
                        <div itemProp="address" itemScope itemType="https://schema.org/PostalAddress" className="footer__address">
                            <span itemProp="streetAddress">пр-т Независимости, 25</span>, 
                            <span itemProp="addressLocality"> Минск</span>
                        </div>
                        <span itemProp="telephone" className="footer__phone">+375 (25) 712-14-85</span>
                    </div>
                </div>

                <div className="footer__right">
                    <div className="footer__column">
                        <a href="#">Features</a>
                        <a href="#">Pricing</a>
                        <a href="#">Login</a>
                        <a href="#">Signup</a>
                    </div>
                    <div className="footer__column">
                        <a href="#">Terms of Use</a>
                        <a href="#">Privacy Policy</a>
                        <a href="#">Legal Notice</a>
                    </div>
                    <div className="footer__column">
                        <a href="#">Feedback</a>
                        <a href="#">Privacy Policy</a>
                        <a href="#">Legal Notice</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;