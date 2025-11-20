import Link from "next/link";
import useSWR from "swr";
import { deleteFetcher, postFetcher } from "../../lib/fetcher";
import DeletePLCButton from "../buttons/node/DeletePLCButton";
import ErrorMessage from "../ErrorMessage";
import Button from "../form/Button";
import LoadingBox from "../LoadingBox";

type Props = {
  children?: React.ReactNode;
  error: any;
  data: any;
  onMutate: () => void;
  adminMode?: boolean;
};

function MediaTableRow({
  id,
  url,
  name,
  type,
  status = "UNKNOWN",
  onMutate,
  adminMode = false,
}: {
  id: string;
  url: string;
  name: string;
  type: string;
  status?: string;
  adminMode?: boolean;
  onMutate: () => void;
}) {
  console.log(name);

  return (
    <tr>
      <td>{id}</td>
      <td>{name}</td>
      <td>{type}</td>
      <td>{status}</td>
      <td className="text-right">
        <Button
          style="delete"
          onClick={() => {
            deleteFetcher(`/api/media/${id}`)
              .then(() => onMutate())
              .catch((err) => console.error(err));
          }}
        >
          Delete
        </Button>
        {adminMode && (
          <div className="flex">
            <button
              className="btn btn-sm btn-primary mr-2"
              onClick={() => {
                postFetcher("/api/admin/media/moderate", {
                  id,
                  status: "APPROVED",
                })
                  .then(() => onMutate())
                  .catch((err) => console.error(err));
              }}
            >
              Approve
            </button>
            <button
              className="btn btn-sm btn-danger"
              onClick={() => {
                postFetcher("/api/admin/media/moderate", {
                  id,
                  status: "REJECTED",
                })
                  .then(() => onMutate())
                  .catch((err) => console.error(err));
              }}
            >
              Reject
            </button>
          </div>
        )}
      </td>
    </tr>
  );
}

function MediaTableSkeleton({ children }: { children: React.ReactNode }) {
  return (
    <table>
      <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Type</th>
        <th>Status</th>
        <th className="text-right">Actions</th>
      </tr>
      {children}
    </table>
  );
}

export default function MediaTable({
  error,
  data,
  onMutate,
  adminMode = false,
}: Props) {
  if (error)
    return (
      <ErrorMessage
        title="failed to load"
        data={JSON.stringify(error.response.data)}
      />
    );
  if (!data)
    return (
      <MediaTableSkeleton>
        {[...Array(10)].map((i) => {
          return (
            <tr key={i}>
              <LoadingBox />
            </tr>
          );
        })}
      </MediaTableSkeleton>
    );

  // render data
  return (
    <MediaTableSkeleton>
      {data.map((media: any) => {
        console.log(media);
        return (
          <MediaTableRow
            key={media.id}
            id={media.id}
            name={media.name}
            url={media.url}
            status={media.status}
            type={media.type}
            onMutate={onMutate}
            adminMode={adminMode}
          />
        );
      })}
    </MediaTableSkeleton>
  );
}
