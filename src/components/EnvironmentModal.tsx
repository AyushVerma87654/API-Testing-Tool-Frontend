import { FC, useState, useEffect } from "react";
import { connect, ConnectedProps } from "react-redux";
import { AppState } from "../redux/store";
import Button from "./Button";
import Input from "./Input";
import { Row } from "../models/request";
import { Environment } from "../models/environment";
import {
  addEnvironmentInitiatedAction,
  closeEnvModalAction,
  editEnvironmentByIdInitiatedAction,
} from "../redux/slice/environmentSlice";
import {
  selectedEnvironmentIdSelector,
  selectedEnvironmentSelector,
} from "../redux/selectors/environmentSelector";
import { userSelector } from "../redux/selectors/userSelector";
import { MdDeleteForever } from "react-icons/md";

interface EnvironmentModalProps extends ReduxProps {}

const EnvironmentModal: FC<EnvironmentModalProps> = ({
  selectedEnvironment,
  selectedEnvironmentId,
  addEnvironment,
  updateEnvironment,
  closeEnvModal,
  user,
}) => {
  const isEditMode = !!selectedEnvironmentId;

  const [name, setName] = useState(selectedEnvironment?.name || "");
  const [rows, setRows] = useState<Row[]>(
    selectedEnvironment
      ? Object.entries(selectedEnvironment.variables).map(([key, value]) => ({
          id: crypto.randomUUID(),
          key,
          value,
        }))
      : [{ id: crypto.randomUUID(), key: "", value: "" }]
  );

  useEffect(() => {
    if (selectedEnvironment) {
      setName(selectedEnvironment.name);
      setRows(
        Object.entries(selectedEnvironment.variables).map(([key, value]) => ({
          id: crypto.randomUUID(),
          key,
          value,
        }))
      );
    }
  }, [selectedEnvironment]);

  const handleChange = (id: string, field: "key" | "value", value: string) => {
    setRows(
      rows.map((row) => (row.id === id ? { ...row, [field]: value } : row))
    );
  };

  const addRow = () => {
    setRows([...rows, { id: crypto.randomUUID(), key: "", value: "" }]);
  };

  const removeRow = (id: string) => {
    setRows(rows.filter((row) => row.id !== id));
  };

  const handleSave = () => {
    const variables: Record<string, string> = {};
    rows.forEach((row) => {
      if (row.key) variables[row.key] = row.value;
    });

    const env: Environment = {
      id: isEditMode ? selectedEnvironment!.id : crypto.randomUUID(),
      name,
      userId: user.id,
      variables,
      createdAt: isEditMode
        ? selectedEnvironment?.createdAt
        : new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    if (isEditMode) updateEnvironment({ env });
    else addEnvironment({ env });

    closeEnvModal();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white rounded shadow-lg w-2/3 max-w-xl p-6">
        <h2 className="text-xl font-semibold mb-4">
          {isEditMode ? "Edit Environment" : "New Environment"}
        </h2>

        <Input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Environment Name"
          className="mb-4"
        />

        <div className="flex flex-col gap-2">
          <table className="w-full table-auto border-collapse">
            <thead>
              <tr>
                <th className="border px-2 py-1 text-left">Key</th>
                <th className="border px-2 py-1 text-left">Value</th>
                <th className="border px-2 py-1">Action</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id}>
                  <td className="border px-2 py-1">
                    <input
                      className="w-full border rounded p-1"
                      value={row.key}
                      onChange={(e) =>
                        handleChange(row.id, "key", e.target.value)
                      }
                    />
                  </td>
                  <td className="border px-2 py-1">
                    <input
                      className="w-full border rounded p-1"
                      value={row.value}
                      onChange={(e) =>
                        handleChange(row.id, "value", e.target.value)
                      }
                    />
                  </td>
                  <td className="border px-2 py-1 text-center">
                    <MdDeleteForever
                      className="text-2xl w-full"
                      onClick={() => removeRow(row.id)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex justify-between mt-4 mx-4">
          <div>
            <Button className="w-fit mx-auto" onClick={addRow}>
              Add Row
            </Button>
          </div>
          <div className="flex items-center gap-3">
            <Button
              onClick={() => closeEnvModal()}
              className="bg-gray-300 hover:bg-gray-400"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              className="bg-blue-500 hover:bg-blue-600 text-white"
            >
              Save
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

const mapStateToProps = (state: AppState) => ({
  selectedEnvironment: selectedEnvironmentSelector(state),
  selectedEnvironmentId: selectedEnvironmentIdSelector(state),
  user: userSelector(state),
});

const mapDispatchToProps = {
  addEnvironment: addEnvironmentInitiatedAction,
  updateEnvironment: editEnvironmentByIdInitiatedAction,
  closeEnvModal: closeEnvModalAction,
};

const connector = connect(mapStateToProps, mapDispatchToProps);
type ReduxProps = ConnectedProps<typeof connector>;

export default connector(EnvironmentModal);
