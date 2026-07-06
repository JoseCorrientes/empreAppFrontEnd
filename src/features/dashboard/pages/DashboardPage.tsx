import { useEffect } from "react";
import { Navigate, useNavigate } from "react-router";

export const DashboardPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("EmpreAppToken");
    if (!token) navigate("/");
  }, [navigate]);

  return <div>DashboardPage</div>;
};
