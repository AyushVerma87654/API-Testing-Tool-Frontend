import { FC, useState } from "react";
import { connect, ConnectedProps } from "react-redux";
import { AppState } from "../redux/store";
import Button from "./Button";
import Input from "./Input";
import {
  collectionsMapSelector,
  selectedCollectionIdSelector,
} from "../redux/selectors/collectionSelector";
import {
  requestsSelector,
  selectedRequestIdSelector,
} from "../redux/selectors/requestSelector";
import {
  fetchCollectionByIdInitiatedAction,
  addCollectionInitiatedAction,
  deleteCollectionByIdInitiatedAction,
  setSelectedCollectionIdAction,
} from "../redux/slice/collectionSlice";
import {
  deleteRequestByIdInitiatedAction,
  fetchRequestByIdInitiatedAction,
  setSelectedRequestIdAction,
} from "../redux/slice/requestSlice";
import { userSelector } from "../redux/selectors/userSelector";
import {
  deleteEnvironmentByIdInitiatedAction,
  fetchEnvironmentByIdInitiatedAction,
  openEnvModalAction,
} from "../redux/slice/environmentSlice";
import {
  environmentsMapSelector,
  selectedEnvironmentIdSelector,
} from "../redux/selectors/environmentSelector";
import { MdDeleteForever } from "react-icons/md";

interface SidebarProps extends ReduxProps {}

const Sidebar: FC<SidebarProps> = ({
  collections,
  requests,
  onSelectCollection,
  onSelectRequest,
  addCollection,
  user,
  selectedCollectionId,
  deleteCollectionById,
  selectedRequestId,
  deleteRequestById,
  openEnvModal,
  selectedEnvironmentId,
  environments,
  fetchEnvironmentById,
  deleteEnvironmentById,
  setSelectedCollectionId,
  setSelectedRequestId,
}) => {
  const [creating, setCreating] = useState(false);
  const [newName, setNewName] = useState("");
  const collectionArray = collections || [];
  const hasCollections = collectionArray.length > 0;
  const environmentArray = Object.values(environments || {});
  const hasEnvironments = environmentArray.length > 0;

  const handleCreate = () => {
    if (!newName.trim()) return;
    addCollection({ collection: { id: "", name: newName, userId: user.id } });
    setNewName("");
    setCreating(false);
  };

  return (
    <div className="min-w-40 max-w-80 bg-gray-100 p-4 flex flex-col gap-6 overflow-y-auto">
      {/* Collections */}
      <div>
        <h2 className="font-bold text-lg mb-2">Collections</h2>

        {!creating && (
          <Button
            className="mb-2 bg-green-500"
            onClick={() => setCreating(true)}
          >
            + New Collection
          </Button>
        )}

        {creating && (
          <div className="flex flex-col gap-2 mb-3">
            <Input
              autoFocus
              placeholder="Collection name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleCreate()}
            />

            <div className="flex gap-2">
              <Button className="bg-blue-600" onClick={handleCreate}>
                Save
              </Button>
              <Button
                className="bg-gray-400"
                onClick={() => setCreating(false)}
              >
                Cancel
              </Button>
            </div>
          </div>
        )}

        {!hasCollections && (
          <div className="text-gray-500 text-sm">
            No collections found. Create one to get started.
          </div>
        )}

        {hasCollections && (
          <div className="space-y-2">
            {collectionArray.map((col) => {
              const collectionRequests = Object.values(requests).filter(
                (r) => r.collectionId === col.id
              );

              return (
                <div
                  key={col.id}
                  className={`border rounded-lg p-2 flex flex-col gap-1 ${
                    selectedCollectionId === col.id && "border-3"
                  }`}
                >
                  <div className="flex items-center justify-between rounded-lg m-2 cursor-pointer bg-gray-300 text-black">
                    <span
                      onClick={() => {
                        onSelectCollection(col.id);
                        setSelectedRequestId("");
                      }}
                      className="p-2 grow"
                    >
                      {col.name}
                    </span>
                    <MdDeleteForever
                      onClick={() => deleteCollectionById(col.id)}
                      className="text-2xl mr-2"
                    />
                  </div>

                  <div className="flex flex-col gap-1 ml-2">
                    {collectionRequests.length === 0 && (
                      <div className="text-gray-400 text-sm">
                        No requests yet
                      </div>
                    )}

                    {collectionRequests.map((r) => (
                      <div
                        key={r.id}
                        className={`flex items-center justify-between bg-gray-200 text-left text-sm cursor-pointer ${
                          selectedRequestId === r.id && "border-2"
                        }`}
                      >
                        <span
                          onClick={() => {
                            onSelectRequest(r.id);
                            setSelectedCollectionId(col.id);
                          }}
                          className="p-2 grow"
                        >
                          {r.name}
                        </span>
                        <MdDeleteForever
                          onClick={() => deleteRequestById(r.id)}
                          className="text-2xl mr-2"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Environments */}
      <div>
        <h2 className="font-bold text-lg mb-2">Environments</h2>
        <Button className="mb-2 bg-green-500" onClick={() => openEnvModal()}>
          + New Environment
        </Button>
        {!hasEnvironments && (
          <div className="text-gray-500 text-sm">
            No environments found. Create one to get started.
          </div>
        )}

        {hasEnvironments && (
          <div className="border">
            {environmentArray.map((env) => (
              <div
                key={env.id}
                className={`flex items-center justify-between rounded-lg m-2 cursor-pointer bg-gray-300 text-black ${
                  selectedEnvironmentId === env.id && "border-3 mx-2"
                }`}
              >
                <span
                  onClick={() => fetchEnvironmentById(env.id)}
                  className="p-2 grow"
                >
                  {env.name}
                </span>
                <MdDeleteForever
                  onClick={() => deleteEnvironmentById(env.id)}
                  className="text-2xl mr-2"
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const mapStateToProps = (state: AppState) => ({
  collections: collectionsMapSelector(state),
  requests: requestsSelector(state),
  user: userSelector(state),
  selectedCollectionId: selectedCollectionIdSelector(state),
  selectedRequestId: selectedRequestIdSelector(state),
  environments: environmentsMapSelector(state),
  selectedEnvironmentId: selectedEnvironmentIdSelector(state),
});

const mapDispatchToProps = {
  onSelectCollection: fetchCollectionByIdInitiatedAction,
  onSelectRequest: fetchRequestByIdInitiatedAction,
  addCollection: addCollectionInitiatedAction,
  deleteCollectionById: deleteCollectionByIdInitiatedAction,
  deleteRequestById: deleteRequestByIdInitiatedAction,
  openEnvModal: openEnvModalAction,
  fetchEnvironmentById: fetchEnvironmentByIdInitiatedAction,
  deleteEnvironmentById: deleteEnvironmentByIdInitiatedAction,
  setSelectedCollectionId: setSelectedCollectionIdAction,
  setSelectedRequestId: setSelectedRequestIdAction,
};

const connector = connect(mapStateToProps, mapDispatchToProps);
type ReduxProps = ConnectedProps<typeof connector>;

export default connector(Sidebar);
