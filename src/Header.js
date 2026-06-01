import logo from "./Assets/Logo.svg"

function Header(){
    return (
        <div>
            <header>
                <img
                    height={100}
                    src={logo}
                    alt='Logo'
                />
            </header>
        </div>
    );
}

export default Header;