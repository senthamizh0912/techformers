import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <nav className="fixed w-full z-50 top-0 left-0">
      <div className="glassmorphism m-4 px-6 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
          ArthaAI
        </Link>
        <div className="flex gap-4">
          {token ? (
            <>
              <Link to="/dashboard" className="text-gray-700 hover:text-blue-600 font-medium px-4 py-2">Dashboard</Link>
              <Link to="/profile" className="text-gray-700 hover:text-blue-600 font-medium px-4 py-2">Profile</Link>
              <Link to="/chat" className="text-gray-700 hover:text-blue-600 font-medium px-4 py-2">Helper Chat</Link>
              <button onClick={handleLogout} className="bg-red-500/10 text-red-600 hover:bg-red-500/20 px-4 py-2 rounded-lg font-medium transition-colors">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-blue-600 font-medium px-4 py-2 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors">Login</Link>
              <Link to="/register" className="bg-blue-600 text-white font-medium px-4 py-2 rounded-lg shadow-md hover:bg-blue-700 transition-colors">Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
