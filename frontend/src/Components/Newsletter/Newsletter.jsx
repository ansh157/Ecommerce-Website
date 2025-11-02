import "./Newsletter.css"

export const Newsletter = () => {
    return (
        <div className="newsletter-main">
            <h2>Subscribe to the NewsLetter</h2>
            <p>Get exclusive offers right in your inbox!</p>
            <div className="newsletter-form">
                <form> 
                <input type="email" name="email" id="email-box" placeholder="Enter your email address"/>
                <button>Subscribe</button>
            </form>
            </div>
            
        </div>
    )
}