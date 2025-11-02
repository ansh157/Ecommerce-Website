import "./MenHero.css"
import menHeroImg from "../../assets/menHero.jpg"
import { Link } from "react-router-dom"

export const MenHero = () => {
    return (
        <div className="main-option">
        <div className="menHero-main">
            <Link to="/men">Shop Men</Link>
        </div>
        <div className="womenHero-main">
            <Link to="/women">Shop Women</Link>
        </div>
        </div>
    )
}