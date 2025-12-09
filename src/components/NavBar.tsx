import { FC, useEffect } from "react";
import { Link } from "react-router-dom";
import { connect, ConnectedProps } from "react-redux";
import { AppState } from "../redux/store";
import {
  isLoggedInSelector,
  userSelector,
} from "../redux/selectors/userSelector";
import Button from "./Button";
import {
  fetchMeInitiatedAction,
  logoutInitiatedAction,
} from "../redux/slice/userSlice";
import { fetchCollectionsInitiatedAction } from "../redux/slice/collectionSlice";
import { fetchEnvironmentsByUserIdInitiatedAction } from "../redux/slice/environmentSlice";

const NavBar: FC<ReduxProps> = ({
  user,
  isLoggedIn,
  initiateLogout,
  fetchProfile,
  fetchCollections,
  fetchEnvironmentsByUserId,
}) => {
  useEffect(() => {
    fetchProfile();
  }, []);
  useEffect(() => {
    user.id && fetchCollections(user.id);
    user.id && fetchEnvironmentsByUserId(user.id);
  }, [isLoggedIn]);
  return (
    <nav className="bg-linear-to-r from-teal-400 via-emerald-500 to-green-500 backdrop-blur-md shadow-md top-0 z-50 whitespace-nowrap">
      <div className="mx-auto px-6 py-6 flex justify-between items-center">
        {/* Left — Brand */}
        <Link
          to="/"
          className="text-2xl font-bold text-orange-500 hover:text-orange-600 transition"
        >
          API Testing Tool
        </Link>

        <div className="flex items-center justify-center space-x-4">
          {isLoggedIn ? (
            <>
              <Link
                to="/profile"
                className="rounded-full bg-blue-500 text-rose-700 w-10 h-10 flex items-center justify-center text-3xl font-semibold"
              >
                {user.name.charAt(0).toUpperCase()}
              </Link>
              <Button
                onClick={() => initiateLogout()}
                className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-md text-sm transition"
              >
                Logout
              </Button>
            </>
          ) : (
            <Link to="/login">
              <Button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-md transition">
                Login
              </Button>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

const mapStateToProps = (state: AppState) => ({
  user: userSelector(state),
  isLoggedIn: isLoggedInSelector(state),
});

const mapDispatchToProps = {
  initiateLogout: logoutInitiatedAction,
  fetchProfile: fetchMeInitiatedAction,
  fetchCollections: fetchCollectionsInitiatedAction,
  fetchEnvironmentsByUserId: fetchEnvironmentsByUserIdInitiatedAction,
};

const connector = connect(mapStateToProps, mapDispatchToProps);
type ReduxProps = ConnectedProps<typeof connector>;

export default connector(NavBar);
