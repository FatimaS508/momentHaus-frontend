
import "./TemporaryPage.css";

function TemporaryPage({ settings }) {
    const {
        title = "Little moments, printed with love.",
        description = "We're bringing instant memories to Layali Al Muharraq. Come find us and take home a little piece of happiness.",
        buttonText = "FIND US AT LAYALI AL MUHARRAQ",
        buttonLink = "",
        theme = "ivory",
        showLogo = true,
    } = settings || {};

    return (
        <main className={`temporary-page theme-${theme}`}>
            <div className="temporary-shell">

                {/* Header */}
                <header className="temporary-header">
                    {showLogo && (
                        <a href="/" className="temporary-logo">
                            <img src="/images/MH_logo.png" alt="Moment Haus" />
                        </a>
                    )}

                    <span className="temporary-header-note">
                        INSTANT PHOTOGRAPHY · BAHRAIN
                    </span>
                </header>

                {/* Main Content */}
                <section className="temporary-main">

                    <div className="temporary-side-note">
                        <span>01</span>
                        <span className="temporary-side-line"></span>
                        <span>MADE TO REMEMBER</span>
                    </div>

                    <div className="temporary-copy">

                        <span className="temporary-eyebrow">
                            A LITTLE SOMETHING IS DEVELOPING
                        </span>

                        <h1>{title}</h1>

                        <div className="temporary-description">
                            <span className="temporary-star">✳</span>
                            <p>{description}</p>
                        </div>

                        {buttonText && buttonLink && (
                            <a
                                href={buttonLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="temporary-button"
                            >
                                {buttonText}
                                <span>↗</span>
                            </a>
                        )}

                        <div className="temporary-signature">
                            See you there, lovely people <span>♡</span>
                        </div>
                    </div>

                    {/* CSS-only decorative composition */}
                    <div className="temporary-art" aria-hidden="true">
                        <div className="film-frame film-frame-one">
                            <div className="film-inner">
                                <span>CAPTURE</span>
                                <strong>the little<br />things.</strong>
                                <small>FRAME Nº 001</small>
                            </div>
                        </div>

                        <div className="film-frame film-frame-two">
                            <div className="film-inner">
                                <span>KEEP</span>
                                <strong>the<br />feeling.</strong>
                                <small>FRAME Nº 002</small>
                            </div>
                        </div>

                        <span className="art-star">✳</span>
                        <span className="art-heart">♡</span>
                        <span className="art-caption">A MOMENT, FOREVER.</span>
                    </div>

                </section>

                {/* Location strip */}
                <section className="temporary-location">
                    <div>
                        <span className="location-label">COME SAY HELLO</span>
                        <h2>Find us at <em>Layali Al Muharraq.</em></h2>
                    </div>

                    <span className="location-arrow">✳</span>
                </section>

                {/* Footer */}
                <footer className="temporary-footer">
                    <span>MOMENT HAUS © 2026</span>
                    <span>MADE TO REMEMBER, ALWAYS.</span>
                    <span>BAHRAIN ♡</span>
                </footer>

            </div>
        </main>
    );
}

export default TemporaryPage;

