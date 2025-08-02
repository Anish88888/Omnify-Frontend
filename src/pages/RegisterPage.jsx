import { useNavigate, useLocation } from "react-router-dom";
import Register from "../Components/Auth/Register";

const RegisterPage = ({ setIsLoggedIn }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleRegister = () => {
    setIsLoggedIn(true);
    navigate(location.state?.from || "/", { replace: true });
  };

  return <Register onRegister={handleRegister} />;
};

export default RegisterPage;
