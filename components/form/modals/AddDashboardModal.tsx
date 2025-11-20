import { Button } from "@/components/ui/button";
import { useFormik } from "formik";
import { Plus } from "lucide-react";
import { useSession } from "next-auth/react";
import { toast } from "react-toastify";
import useSWR from "swr";
import useModal from "../../../lib/hooks/useModal";
import Modal from "../../modals/Modal";
import InputContainer from "../InputContainer";

type Props = {
  onAdd?: () => void;
};

export default function AddDashboardModal({ onAdd }: Props) {
  const { data: session, status } = useSession();
  const { isOpen, toggle } = useModal();

  let s = session as any; // TODO: hack, fix this

  const formik = useFormik({
    initialValues: {
      name: "",
      ownerId: s?.user?.id,
    },
    onSubmit: async (values) => {
      try {
        const requestOptions = {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        };

        const response = await fetch("/api/dashboards", requestOptions);
        const newDashboard = await response.json();

        toggle();
        onAdd?.();

        toast(`Added Dashboard ${newDashboard.name}`, {
          type: "success",
        });

        formik.resetForm();
      } catch (e) {
        toast("Error adding dashboard", {
          type: "error",
        });
      }
    },
  });
  // TODO: Add demoLock functionality to shadcn
  return (
    <>
      <div className="dark">
        <Button onClick={toggle}>
          <Plus />
          Add dashboard
        </Button>
        <Modal
          isOpen={isOpen}
          toggle={toggle}
          closButton={false}
          title="Add Dashboard"
        >
          <form onSubmit={formik.handleSubmit}>
            <InputContainer>
              <label htmlFor="name">Name</label>
              <input
                type="text"
                name="name"
                onChange={formik.handleChange}
                value={formik.values.name}
              ></input>
            </InputContainer>
            <Button type="submit">Submit</Button>
            {/* <Button type="submit" demoLock>
            Submit
          </Button> */}
            <Button onClick={toggle} variant="ghost">
              Cancel
            </Button>
          </form>
        </Modal>
      </div>
    </>
  );
}
