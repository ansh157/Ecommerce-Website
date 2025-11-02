import "./Footer.css"
import mainLogo from "../../assets/main-logo.jpg"
import instalogo from "../../assets/insta-logo.jpg"
import pinterestlogo from "../../assets/pinterest-logo.png"


export const Footer = () => {
    return (
        <div className="footer-main">
            <div className="footer-logo">
                <img src={mainLogo} alt="logo" />
            </div>
            <div className="footer-menu">
                <a href="">Company</a>
                <a href="">Office</a>
                <a href="">About</a>
                <a href="">Contact</a>
            </div>
            <div className="footer-logos">
                <img src={instalogo} alt="insta-logo" />
                <img src={pinterestlogo} alt="pinterest-logo" />
            </div>
            <div className="footer-line-copyright">
                <hr />
                <p> Copyright @ 2025 | All Right Reserved</p>
            </div>
        </div>
    )
}