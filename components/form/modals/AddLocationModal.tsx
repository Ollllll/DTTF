import { useFormik } from "formik";
import { toast } from "react-toastify";
import { mutate } from "swr";
import useModal from "../../../lib/hooks/useModal";
import Modal from "../../modals/Modal";
import Button from "../Button";
import InputContainer from "../InputContainer";
import DashboardSelect from "../selects/DashboardSelect";
import { useEffect, useRef, useState } from "react";
import MediaSelect from "../selects/MediaSelect";

type Props = {
  onMutate: () => void;
  editInput?: any | null;
  editMode?: boolean;
  locationId?: string | null;
};

export default function AddLocationModal({
  onMutate,
  editInput = null,
  editMode = false,
  locationId = null,
}: Props) {
  const { isOpen, toggle } = useModal();
  const [dashboards, setDashboards] = useState(new Array(0));
  const dashboardSelect = useRef();
  const [currentDash, setCurrentDash] = useState("");

  useEffect(() => {
    if (editMode && editInput) {
      setDashboards(
        (editInput as any)["dashboards"].map((dashboard: any) => dashboard.id),
      );
    }
  }, [editMode, editInput]);

  const formik = useFormik({
    initialValues: editMode
      ? editInput!
      : {
          name: "",
          contactPerson: "",
          address: "",
          matterport: "",
          imageUrl: "",
          locationImageUrl: "",
          dashboards: [],
        },
    onSubmit: editMode
      ? (values) => {
          (editInput as any).dashboards = dashboards as never[];
          fetch("/api/locations/" + locationId!, {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(values),
          }).then((res) => {
            if (res.ok) {
              toast.success("Location edited");
              mutate("/api/locations");
              onMutate();
              toggle();
            } else {
              toast.error("Something went wrong");
            }
          });
        }
      : (values) => {
          (values as any).dashboards = dashboards as never[];
          fetch("/api/locations", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(values),
          }).then((res) => {
            if (res.ok) {
              toast.success("Location added");
              mutate("/api/locations");
              onMutate();
              toggle();
            } else {
              toast.error("Something went wrong");
            }
          });
        },
  });

  console.log(dashboards);

  return (
    <>
      <button onClick={toggle}>{editMode ? "Edit" : "Add"} Location</button>
      <Modal isOpen={isOpen} toggle={toggle} closButton={false}>
        <form onSubmit={formik.handleSubmit}>
          <InputContainer>
            <label htmlFor="name">Name</label>
            <input
              placeholder="eg. My Location"
              type="text"
              name="name"
              onChange={formik.handleChange}
              value={formik.values.name}
            />
          </InputContainer>
          <InputContainer>
            <label htmlFor="contactPerson">Contact Person</label>
            <input
              placeholder="eg. John Doe (555) 555-5555"
              type="text"
              name="contactPerson"
              onChange={formik.handleChange}
              value={formik.values.contactPerson}
            />
          </InputContainer>
          <InputContainer>
            <label htmlFor="address">Address</label>
            <input
              placeholder="eg. 1234 Main St, City, State 12345"
              name="address"
              type="text"
              onChange={formik.handleChange}
              value={formik.values.address}
            />
          </InputContainer>
          <InputContainer>
            <label htmlFor="matterport">Matterport URL</label>
            <input
              placeholder="https://my.matterport.com/show/?m=xxxxxxxxxxxx"
              name="matterport"
              type="text"
              onChange={formik.handleChange}
              value={formik.values.matterport}
            />
          </InputContainer>
          <MediaSelect
            name="imageUrl"
            title="Select Location Logo"
            onChange={formik.handleChange}
            value={formik.values.imageUrl}
            type="IMAGE"
          />
          <MediaSelect
            name="locationImageUrl"
            title="Select Location Image"
            onChange={formik.handleChange}
            value={formik.values.locationImageUrl}
            type="IMAGE"
          />
          <DashboardSelect
            ref={dashboardSelect}
            onChange={(e) => {
              setCurrentDash(e.target.value as string);
              console.log(e.target.value);
            }}
          />
          <Button
            type="button"
            style="add"
            onClick={() => {
              setDashboards([...dashboards, currentDash]);
            }}
          >
            Add Dashboard to List
          </Button>
          <br></br>
          <ul>
            {dashboards.map((dash) => (
              <li key={dash}>
                {dash}
                <button
                  onClick={() => {
                    setDashboards(dashboards.filter((d) => d !== dash));
                  }}
                >
                  DEL
                </button>
              </li>
            ))}
          </ul>
          <br></br>
          <Button type="submit" demoLock>
            {editMode ? "Edit" : "Add"} Location
          </Button>
          <button onClick={toggle}>Cancel</button>
        </form>
      </Modal>
    </>
  );
}
