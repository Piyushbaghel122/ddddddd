import { useState } from "react";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import type { RootState } from "../../app/store";
import { useAuth } from "../../features/auth/hooks/useAuth";
import "./profile.scss";

export default function ProfileMenu() {
  const [open, setOpen] = useState(false);
  const user = useSelector((state: RootState) => state.auth.user);
  const { handleLogout } = useAuth();
  const navigate = useNavigate();
  const displayName = user?.username || "Piyush BHAIYA";

  const logout = async () => {
    await handleLogout();
    setOpen(false);
    navigate("/login");
  };

  return (
    <div className="shared-profile-wrap">
      <button
        aria-expanded={open}
        aria-haspopup="menu"
        className="shared-profile-trigger"
        onClick={() => setOpen((value) => !value)}
        type="button"
      >
        <span className="shared-profile-face">:)</span>
        <b className={open ? "open" : ""}>^</b>
      </button>

      {open ? (
        <div className="shared-profile-menu" role="menu">
          <div className="shared-profile-identity">
            <span>:)</span>
            <strong>{displayName}</strong>
          </div>
          <Link onClick={() => setOpen(false)} role="menuitem" to="/profile">
            <i>○</i>
            Profile
          </Link>
          <button className="shared-logout" onClick={logout} role="menuitem" type="button">
            <i>↪</i>
            Logout
          </button>
        </div>
      ) : null}
    </div>
  );
}
