import './Header.css';

export function Header() {
    return (
        <header className="app-header">
            <div className="header-content">
                <h1 className="app-logo">
                    EL<span className="logo-accent">I12</span>
                </h1>
                <p className="app-tagline">No dumb questions. Just clear answers.</p>

                <div className="header-actions">
                    {/* Placeholder for future links/auth */}
                </div>
            </div>
        </header>
    );
}
