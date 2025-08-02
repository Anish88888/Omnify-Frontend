import { useNavigate, useLocation } from "react-router-dom";
import Login from "../Components/Auth/Login";

const LoginPage = ({ setIsLoggedIn }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogin = () => {
    setIsLoggedIn(true);
    navigate(location.state?.from || "/", { replace: true });
  };

  return <Login onLogin={handleLogin} />;
};

export default LoginPage;
