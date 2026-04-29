const Header = () => (
    <header className="header">
        <div className="header__logo logo">
            <div className="logo__circle">BS</div>
            <h1 className="logo__title">BlogSpace</h1>
        </div>
        <nav className="header__nav nav">
            <ul className="nav__list">
                <li className="nav__item"><a href="/" className="nav__link">Home</a></li>
                <li className="nav__item">|</li>
                <li className="nav__item"><a href="#" className="nav__link">Trending</a></li>
                <li className="nav__item">|</li>
                <li className="nav__item"><a href="#" className="nav__link">Posts</a></li>
                <li className="nav__item">|</li>
                <li className="nav__item"><a href="#" className="nav__link">About</a></li>
            </ul>
        </nav>

        <form action="" method="GET" className="header__search">
            <input name="q" type="text" placeholder="Search..." className="subscribe__input" />
        </form>
    </header>
);
export default Header;