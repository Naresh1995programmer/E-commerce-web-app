import React, { useRef, useState, useContext } from 'react'
import './Navbar.css';
import logo from "../Assets/logo-img/logo.jpg";
import cartIcon from "../Assets/cart_icon.png"
import { Link } from 'react-router-dom';
import dropdown_icon from "../Assets/arrow-down.png";
import { AuthContext } from '../../Context/AuthContext';
import { Shopcontext } from '../../Context/Shopcontext';

const Navbar = () => {
    const { username, logout } = useContext(AuthContext);
    const { getTotalCartAmount } = useContext(Shopcontext);
    // console.log(username);
    
    // console.log(username);
    // const navigate = useNavigate();
    // const [user, setUser] = useState("");
    const [menu, setmenu] = useState('Shop');
    const menuRef = useRef();

    const dropdown_handler = (e) => {
        menuRef.current.classList.toggle("nav-menu-visible");
        e.target.classList.toggle("open");

    }


    // useEffect(() => {
    //     // const storedname = localStorage.getItem("username");
    //     if (username) {
    //         setUser(username);
    //     }
    // }, [username]);

    // const handleLogout = () => {
    //     localStorage.removeItem('username');
    //     setUser('')
    //     navigate('/loginSignup');

    // }

    return (
        <div className='navbar'>
            <div className='nav-logo'>
                <img src={logo} alt="LogoImage" />
                <p>SHOPPY WEAR</p>

            </div>
            <img className='nav-dropdown' onClick={dropdown_handler} src={dropdown_icon} alt="dropdown icon" />
            <ul ref={menuRef} className="nav-menu">
                <li onClick={() => setmenu('Shop')}><Link to='/'>Shop</Link>{menu === 'Shop' ? <hr /> : <></>}</li>
                <li onClick={() => setmenu('Men')}><Link to='/mens'>Men</Link> {menu === 'Men' ? <hr /> : <></>}</li>
                <li onClick={() => setmenu('Women')}><Link to='/womens'>Women</Link>{menu === 'Women' ? <hr /> : <></>}</li>
                <li onClick={() => setmenu('Kids')}><Link to='/kids'>Kids</Link> {menu === 'Kids' ? <hr /> : <></>}</li>
            </ul>
            <div className="nav-login">
                {username ? (
                    <button onClick={logout}>Logout</button>
                ) : (
                    <Link to="/loginSignup"><button>Login</button></Link>
                )}
                <div className={username ? 'welcome-user' : 'no-user'}>
                    {username ? (
                        <p>Welcome, <span>{username ? (username.charAt(0).toUpperCase() + username.slice(1)) : null}!</span></p>
                    ) : (
                        null
                    )}
                </div>

                {username ?
                    (<Link to="/cart"><img src={cartIcon} alt="" /></Link>)
                    : (<img src={cartIcon} alt="" style={{cursor:'pointer'}} onClick={() => alert("Please login before checking your catt details")} />)}

                {/* <Link to="/cart"><img src={cartIcon} alt="" /></Link> */}
                {username && (
                    <div className='nav-cart-count'>{getTotalCartAmount()[1]}</div>
                )}
            </div>
        </div>
    )
}

export default Navbar