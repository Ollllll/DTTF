import Link from "next/link";
import useSWR from "swr";
import { getFetcher } from "../../lib/fetcher";
import DeletePLCButton from "../buttons/node/DeletePLCButton";
import ErrorMessage from "../ErrorMessage";
import LoadingBox from "../LoadingBox";

type Props = {
  children?: React.ReactNode;
  error: any;
  data: any;
  onMutate: () => void;
};

function RobotTableRow({
  robotName,
  onMutate,
}: {
  robotName: string;
  onMutate: () => void;
}) {
  // useSWR to get the data
  const { data, error } = useSWR(
    `/api/external/digitaltwinservice/Database/GetInformationOfRobot?name=${robotName}`,
    getFetcher,
  );

  if (error) {
    return (
      <tr>
        <td>
          <ErrorMessage
            title="failed to load, this may be due to digitaltwinservice being unvavailable"
            data={JSON.stringify(error.response.data)}
          />
        </td>
      </tr>
    );
  }

  if (!data) {
    return (
      <tr>
        <td>
          <LoadingBox />
        </td>
      </tr>
    );
  }

  return (
    <tr>
      <td>{`${robotName} (${data[1]})`}</td>
      <td>{data[0]}</td>
      <td>
        {data[2] == "1" ? (
          <div>
            <span className="bg-green-500 w-4 h-4 rounded-lg inline-block mr-2"></span>
            Online
          </div>
        ) : (
          <div>
            <span className="bg-red-500 w-4 h-4 rounded-lg inline-block mr-2"></span>
            Offline
          </div>
        )}
      </td>
      <td className="text-right">
        <DeletePLCButton
          deviceName={robotName}
          type="robot"
          mutate={onMutate}
        />
      </td>
    </tr>
  );
}
function PLCTableRow({
  plcName,
  onMutate,
}: {
  plcName: string;
  onMutate: () => void;
}) {
  // useSWR to get the data
  const { data, error } = useSWR(
    `/api/external/digitaltwinservice/Database/GetInformationOfPlc?name=${plcName}`,
    getFetcher,
  );

  if (error) {
    return (
      <tr>
        <td>
          <ErrorMessage
            title="failed to load, this may be due to digitaltwinservice being unvavailable"
            data={JSON.stringify(error.response.data)}
          />
        </td>
      </tr>
    );
  }

  if (!data) {
    return (
      <tr>
        <td>
          <LoadingBox />
        </td>
      </tr>
    );
  }

  return (
    <tr>
      <td>
        <Link
          className="font-bold"
          href={`/devices/${encodeURIComponent(plcName)}`}
        >
          {plcName}
        </Link>
      </td>
      <td>{data[0]}</td>
      <td>
        {data[4] == "1" ? (
          <div>
            <span className="bg-green-500 w-4 h-4 rounded-lg inline-block mr-2"></span>
            Online
          </div>
        ) : (
          <div>
            <span className="bg-red-500 w-4 h-4 rounded-lg inline-block mr-2"></span>
            Offline
          </div>
        )}
      </td>
      <td className="text-right">
        <DeletePLCButton deviceName={plcName} type="plc" mutate={onMutate} />
      </td>
    </tr>
  );
}

function PLCTableSkeleton({ children }: { children: React.ReactNode }) {
  return (
    <table>
      <thead>
        <tr>
          <th>PLC Name</th>
          <th>Address</th>
          <th>Status</th>
          <th className="text-right">Actions</th>
        </tr>
      </thead>
      <tbody>{children}</tbody>
    </table>
  );
}

export default function PLCTable({ error, data, onMutate }: Props) {
  if (error)
    return (
      <ErrorMessage
        title="failed to load, this may be due to digitaltwinservice being unvavailable"
        data={JSON.stringify(error.response?.data)}
      />
    );
  if (!data)
    return (
      <PLCTableSkeleton>
        {[...Array(10)].map((i) => {
          return (
            <tr key={i}>
              <td
                className={`w-full h-8 bg-slate-600 rounded animate-pulse my-2`}
              ></td>
            </tr>
          );
        })}
      </PLCTableSkeleton>
    );

  // render data
  return (
    <PLCTableSkeleton>
      {data.map(({ item1, item2 }: { item1: string; item2: string }) =>
        item2 === "plc" ? (
          <PLCTableRow key={item1} plcName={item1} onMutate={onMutate} />
        ) : (
          <RobotTableRow key={item1} robotName={item1} onMutate={onMutate} />
        ),
      )}
    </PLCTableSkeleton>
  );
}
