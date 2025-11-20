import { useSession } from "next-auth/react";
import Link from "next/link";
import React from "react";
import useSWR from "swr";
import Card from "../components/Card";
import Button from "../components/form/Button";
import Container from "../components/layout/container";
import Toolbar from "../components/layout/Toolbar";
import MediaTable from "../components/tables/MediaTable";
import { getFetcher, postFetcher } from "../lib/fetcher";

type Props = {};

function MediaPageToolbar({ onMutate }: { onMutate: () => void }) {
  const { data: session, status } = useSession();
  const [filetypes, setFiletypes] = React.useState<string>(".png, .jpg");
  const [type, setType] = React.useState<string>("IMAGE");

  const submitForm = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(e);
    const data = new FormData(e.currentTarget);
    console.log(data.get("type"));

    const file = (e.currentTarget[1] as any).files[0];

    const filename = encodeURIComponent(file.name);
    let fileType = encodeURIComponent(file.type);
    let fileEncoding = null;

    if (type === "UNITY_DATA") {
      fileType = "application/data";
    } else if (type === "UNITY_BUILD") {
      fileType = "application/wasm";
    } else if (type === "UNITY_LOADER") {
      fileType = "application/js";
    } else if (type === "UNITY_FRAMEWORK") {
      fileType = "application/js";
    }

    const res = await fetch(
      `/api/media?file=${filename}&fileType=${fileType}&type=${data.get(
        "type",
      )}`,
    );
    const { url, fields } = await res.json();
    console.log(url, fields);
    const formData = new FormData();

    Object.entries({ ...fields, file }).forEach(([key, value]) => {
      formData.append(key, value as string);
    });

    postFetcher(url, formData)
      .then((res) => {
        console.log(res);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const s = session as any;

  return (
    <Toolbar heading="Media">
      <div className="flex gap-2">
        {session && s?.user?.role === "ADMIN" && (
          <Link href="/media/approval">
            <Button>Approval</Button>
          </Link>
        )}
        <form onSubmit={submitForm} className="flex gap-2">
          <select
            name="type"
            onChange={(e) => {
              switch (e.target.value) {
                case "IMAGE":
                  setFiletypes(".png, .jpg");
                  setType("IMAGE");
                  break;
                case "MODEL":
                  setFiletypes(".gltf, .glb");
                  setType("MODEL");
                  break;
                case "UNITY_DATA":
                  setFiletypes(".data");
                  setType("UNITY_DATA");
                  break;
                case "UNITY_BUILD":
                  setFiletypes(".wasm");
                  setType("UNITY_BUILD");
                  break;
                case "UNITY_LOADER":
                  setFiletypes(".loader.js");
                  setType("UNITY_LOADER");
                  break;
                case "UNITY_FRAMEWORK":
                  setFiletypes(".framework.js");
                  setType("UNITY_FRAMEWORK");
                  break;
              }
            }}
          >
            <option value="IMAGE  ">Image</option>
            <option value="MODEL">Model</option>
            <option value="UNITY_DATA">Unity Data</option>
            <option value="UNITY_BUILD">Unity Build</option>
            <option value="UNITY_LOADER">Unity Loader</option>
            <option value="UNITY_FRAMEWORK">Unity Framework</option>
          </select>
          <input type="file" accept={filetypes} />
          <button type="submit">Upload</button>
        </form>
      </div>
    </Toolbar>
  );
}

export default function MediaPage({}: Props) {
  const { data, error, mutate } = useSWR("/api/userMedia", getFetcher);

  console.log(data);

  return (
    <>
      <MediaPageToolbar onMutate={() => {}} />
      <Container className="mt-4">
        <Card className="mb-4">
          <MediaTable error={error} data={data} onMutate={mutate} />
        </Card>
      </Container>
    </>
  );
}
