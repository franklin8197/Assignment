import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../store/userSlice';

export default function Sidebar() {
  const user = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  return (
    <aside className="sidebar">
      <div className="user-detail">
        <div className="avatar">{user.username.charAt(0).toUpperCase()}</div>
        <div className="user-info">
          <div className="user-name">{user.username}</div>
          <div className="user-email">{user.email}</div>
          <div className="user-role">{user.role}</div>
        </div>
      </div>
      <nav className="menu">
        <NavLink to="/products" className="menu-item">
          Product List
        </NavLink>
        <NavLink to="/profile" className="menu-item">
          Profile Page
        </NavLink>
      </nav>
      <button className="logout-btn" onClick={handleLogout}>
        Logout
      </button>
    </aside>
  );
}
