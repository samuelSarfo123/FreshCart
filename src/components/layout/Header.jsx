import { useState }  from 'react';
import { ImLeaf } from "react-icons/im";
import { CgProfile } from "react-icons/cg";
import { IoCartOutline } from "react-icons/io5";
import SearchBar from "../ui/SearchBar";
import { Link,  useNavigate  } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { supabase } from "../../config/SupabaseClient";
import { useAuth } from "../../context/AuthContext";
export default function Header() {
    const { cartCount } = useCart();
    
    const navigate = useNavigate();
    const [loggingOut, setLoggingOut] = useState(false);
    const [logoutError, setLogoutError] = useState("");
    const [profileOpen, setProfileOpen] = useState(false);
    const { user } = useAuth();
async function handleLogout() {
  if (loggingOut) return;

  setLoggingOut(true);
  setLogoutError("");

  try {
    const { error } = await supabase.auth.signOut();

    if (error) throw error;

    navigate("/login", { replace: true });
  } catch (error) {
    setLogoutError(error.message || "Could not log out.");
  } finally {
    setLoggingOut(false);
  }
}
    return(
        <header className="site-header">
            <div className="header-top-bar">
                <Link to="/home" className="logo-link">
                    <ImLeaf className="logo-icon" />
                    <h1>Fresh<span>Cart</span></h1>
                </Link>
                

                <div className="header-center">
                   <SearchBar />
                </div>

                
           <div className="search-right">
             <div
                className="header-profile"
                onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) {
                    setProfileOpen(false);
                    }
                }}
                onKeyDown={(event) => {
                    if (event.key === "Escape") {
                    setProfileOpen(false);
                    event.currentTarget.querySelector("button")?.focus();
                    }
                }}
                >
                <button
                    type="button"
                    className="profile-toggle"
                    aria-label="Account options"
                    aria-expanded={profileOpen}
                    aria-controls="profile-dropdown"
                    onClick={() => setProfileOpen((open) => !open)}
                >
                    <CgProfile className="profile-icon" aria-hidden="true" />
                </button>

                {profileOpen && (
                    <div id="profile-dropdown" className="profile-dropdown">
                       <div className="profile-summary">
                        <strong>
                            {user?.user_metadata?.full_name || "My Account"}
                        </strong>
                        <span>{user?.email}</span>
                        </div>  
                    <button
                        type="button"
                        className="header-logout-button"
                        onClick={handleLogout}
                        disabled={loggingOut}
                    >
                        {loggingOut ? "Logging out..." : "Log out"}
                    </button>
                    </div>
                )}
            </div>
            <Link
            to="/cart"
            className="header-cart-link"
            aria-label={`Shopping cart, ${cartCount} items`}
            >
            <IoCartOutline aria-hidden="true" />

            {cartCount > 0 && (
                <span className="header-cart-count">
                {cartCount}
                </span>
            )}
           </Link>
           </div>
            </div>
            
            
        </header> 
    )

}