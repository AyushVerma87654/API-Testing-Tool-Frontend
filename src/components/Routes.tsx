import { FC, ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { AppState } from "../redux/store";
import { isLoggedInSelector } from "../redux/selectors/userSelector";

interface BaseRouteProps {
  children: ReactNode;
  redirectTo?: string;
}

export const ProtectedRoute: FC<BaseRouteProps> = ({
  children,
  redirectTo = "/login",
}) => {
  const isLoggedIn = useSelector((state: AppState) =>
    isLoggedInSelector(state)
  );

  if (!isLoggedIn) return <Navigate to={redirectTo} />;

  return <>{children}</>;
};

export const GuestRoute: FC<BaseRouteProps> = ({
  children,
  redirectTo = "/",
}) => {
  const isLoggedIn = useSelector((state: AppState) =>
    isLoggedInSelector(state)
  );

  if (isLoggedIn) return <Navigate to={redirectTo} />;

  return <>{children}</>;
};
