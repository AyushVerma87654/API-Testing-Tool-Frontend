import { FC, useEffect, useState } from "react";
import Input from "../components/Input";
import Button from "../components/Button";
import { connect, ConnectedProps } from "react-redux";
import { AppState } from "../redux/store";
import {
  responseSelector,
  selectedRequestIdSelector,
  selectedRequestSelector,
} from "../redux/selectors/requestSelector";
import { executeRequestInitiatedAction } from "../redux/slice/requestSlice";
import { userSelector } from "../redux/selectors/userSelector";
import { selectedCollectionIdSelector } from "../redux/selectors/collectionSelector";
import RequestEditorTabs from "../components/RequestEditorTabs";
import { Row } from "../models/request";
import { objectToRowsArray, rowsToObject } from "../utils/requestDataTransform";

interface RequestEditorProps extends ReduxProps {}

const RequestEditor: FC<RequestEditorProps> = ({
  request,
  executeRequest,
  savedResponse,
  user,
  selectedCollectionId,
  selectedRequestId,
}) => {
  const [reqName, setReqName] = useState("");
  const [reqMethod, setReqMethod] = useState<"GET" | "POST" | "PUT" | "DELETE">(
    "GET"
  );
  const [reqUrl, setReqUrl] = useState("");
  const [reqHeaders, setReqHeaders] = useState<Row[]>([]);
  const [reqBody, setReqBody] = useState<Row[]>([]);
  const [reqAuth, setReqAuth] = useState<Row[]>([]);
  const [reqParams, setReqParams] = useState<Row[]>([]);
  const [response, setResponse] = useState<any>(savedResponse);

  useEffect(() => {
    if (request?.id) {
      setReqName(request.name);
      setReqMethod(request.method);
      setReqUrl(request.url);
      setReqHeaders(objectToRowsArray(request.headers ?? {}));
      setReqBody(objectToRowsArray(request.body ?? {}));
      setReqAuth(objectToRowsArray(request.auth ?? {}));
      setReqParams(objectToRowsArray(request.params ?? {}));
      setResponse(request?.response);
    }
  }, [request?.id]);
  useEffect(() => {
    if (selectedRequestId === "") {
      setReqName("");
      setReqMethod("GET");
      setReqUrl("");
      setReqHeaders([]);
      setReqBody([]);
      setReqAuth([]);
      setReqParams([]);
      setResponse("");
    }
  }, [selectedRequestId]);
  useEffect(() => {
    if (request?.id === undefined) {
      setResponse(savedResponse);
    }
  }, [savedResponse]);

  return (
    <div className="flex flex-col gap-4 min-w-72 grow m-4">
      <div className="border rounded p-4 flex flex-col gap-2">
        <Input
          value={reqName}
          onChange={(e) => setReqName(e.target.value)}
          placeholder="Request Name"
        />
        <div className="flex gap-2">
          <select
            value={reqMethod}
            onChange={(e) => setReqMethod(e.target.value as any)}
            className="border p-2 rounded"
          >
            <option value="GET">GET</option>
            <option value="POST">POST</option>
            <option value="PUT">PUT</option>
            <option value="DELETE">DELETE</option>
          </select>

          <Input
            value={reqUrl}
            onChange={(e) => setReqUrl(e.target.value)}
            placeholder="Request URL"
            className="flex-1"
          />

          <Button
            onClick={() =>
              executeRequest({
                request: {
                  id: request?.id,
                  name: reqName,
                  method: reqMethod,
                  url: reqUrl,
                  headers: rowsToObject(reqHeaders),
                  body: rowsToObject(reqBody),
                  auth: rowsToObject(reqAuth),
                  params: rowsToObject(reqParams),
                  userId: user.id,
                  collectionId: selectedCollectionId,
                },
              })
            }
          >
            Send
          </Button>
        </div>

        <RequestEditorTabs
          reqMethod={reqMethod}
          reqHeaders={reqHeaders}
          reqBody={reqBody}
          reqAuth={reqAuth}
          reqParams={reqParams}
          setReqHeaders={setReqHeaders}
          setReqBody={setReqBody}
          setReqAuth={setReqAuth}
          setReqParams={setReqParams}
        />
      </div>
      <div className="border rounded p-4 flex flex-col gap-2">
        {response ? (
          <pre style={{ whiteSpace: "pre-wrap" }}>
            {typeof response === "object"
              ? JSON.stringify(response, null, 2)
              : String(response)}
          </pre>
        ) : request?.id && request?.response ? (
          <pre style={{ whiteSpace: "pre-wrap" }}>
            {typeof request.response === "object"
              ? JSON.stringify(request.response, null, 2)
              : String(request.response)}
          </pre>
        ) : (
          <span className="text-center m-6">No response to show</span>
        )}
      </div>
    </div>
  );
};

const mapStateToProps = (state: AppState) => ({
  request: selectedRequestSelector(state),
  savedResponse: responseSelector(state),
  user: userSelector(state),
  selectedCollectionId: selectedCollectionIdSelector(state),
  selectedRequestId: selectedRequestIdSelector(state),
});

const mapDispatchToProps = {
  executeRequest: executeRequestInitiatedAction,
};

const connector = connect(mapStateToProps, mapDispatchToProps);

type ReduxProps = ConnectedProps<typeof connector>;

export default connector(RequestEditor);
