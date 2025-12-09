import { FC } from "react";
import { connect, ConnectedProps } from "react-redux";
import { AppState } from "../redux/store";
import Sidebar from "../components/Sidebar";
import RequestEditor from "./RequestEditor";
import EnvironmentModal from "../components/EnvironmentModal";
import { isEnvModalOpenSelector } from "../redux/selectors/environmentSelector";

const MainWorkspacePage: FC<ReduxProps> = ({ isEnvModalOpen }) => {
  return (
    <div className="flex">
      {isEnvModalOpen && <EnvironmentModal />}
      <Sidebar />
      <RequestEditor />
    </div>
  );
};

const mapStateToProps = (state: AppState) => ({
  isEnvModalOpen: isEnvModalOpenSelector(state),
});

const mapDispatchToProps = {};

const connector = connect(mapStateToProps, mapDispatchToProps);
type ReduxProps = ConnectedProps<typeof connector>;

export default connector(MainWorkspacePage);
