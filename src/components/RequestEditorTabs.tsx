import { FC, useState } from "react";
import { Row } from "../models/request";
import { MdDeleteForever } from "react-icons/md";

interface RequestEditorTabsProps {
  reqMethod: "GET" | "POST" | "PUT" | "DELETE";
  reqHeaders: Row[];
  reqBody: Row[];
  reqAuth: Row[];
  reqParams: Row[];
  setReqHeaders: (val: Row[]) => void;
  setReqBody: (val: Row[]) => void;
  setReqAuth: (val: Row[]) => void;
  setReqParams: (val: Row[]) => void;
}

const RequestEditorTabs: FC<RequestEditorTabsProps> = ({
  reqMethod,
  reqHeaders,
  reqBody,
  reqAuth,
  reqParams,
  setReqHeaders,
  setReqBody,
  setReqAuth,
  setReqParams,
}) => {
  const [activeTab, setActiveTab] = useState("params");

  const tabButton = (key: string, label: string) => (
    <button
      className={`px-4 py-2 border-b-2 ${
        activeTab === key
          ? "border-blue-500 text-blue-600"
          : "border-transparent text-gray-500"
      }`}
      onClick={() => setActiveTab(key)}
    >
      {label}
    </button>
  );

  const renderKeyValueTable = (data: Row[], setter: (val: Row[]) => void) => {
    const handleChange = (
      id: string,
      field: "key" | "value",
      value: string
    ) => {
      const newRows = data.map((row) =>
        row.id === id ? { ...row, [field]: value } : row
      );
      setter(newRows);
    };

    const addRow = () => {
      setter([...data, { id: crypto.randomUUID(), key: "", value: "" }]);
    };

    const removeRow = (id: string) => {
      setter(data.filter((row) => row.id !== id));
    };

    return (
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
            {data.map((row) => (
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
                <td className="border px-2 py-1 text-center cursor-pointer">
                  <MdDeleteForever
                    className="text-2xl w-full"
                    onClick={() => removeRow(row.id)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <button
          className="mt-2 px-4 py-1 border rounded bg-gray-100 hover:bg-gray-200 w-max"
          onClick={addRow}
        >
          Add Row
        </button>
      </div>
    );
  };

  return (
    <div className="w-full border rounded bg-white shadow-sm">
      <div className="flex border-b bg-gray-100">
        {tabButton("params", "Params")}
        {tabButton("headers", "Headers")}
        {tabButton("auth", "Auth")}
        {(reqMethod === "POST" || reqMethod === "PUT") &&
          tabButton("body", "Body")}
      </div>
      <div className="p-4">
        {activeTab === "params" && renderKeyValueTable(reqParams, setReqParams)}
        {activeTab === "headers" &&
          renderKeyValueTable(reqHeaders, setReqHeaders)}
        {activeTab === "auth" && renderKeyValueTable(reqAuth, setReqAuth)}
        {activeTab === "body" &&
          (reqMethod === "POST" || reqMethod === "PUT") &&
          renderKeyValueTable(reqBody, setReqBody)}
      </div>
    </div>
  );
};

export default RequestEditorTabs;
