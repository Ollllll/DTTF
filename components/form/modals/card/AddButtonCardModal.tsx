import { Button } from "@/components/ui/button";
import { useFormik } from "formik";
import { toast } from "react-toastify";
import useModal from "../../../../lib/hooks/useModal";
import { TButtonCard } from "../../../../lib/types/DashboardCard";
import BxPlus from "../../../icons/BxPlus";
import Modal from "../../../modals/Modal";
import InputContainer from "../../InputContainer";

type Props = {
  dashboardId: string;
  onMutate: () => void;
  toggle: () => void;
};

export default function AddButtonCardModal({
  dashboardId,
  onMutate,
  toggle,
}: Props) {
  const formik = useFormik({
    initialValues: {
      name: "",
    },
    onSubmit: (values) => {
      fetch(`/api/dashboards/${dashboardId}/cards`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: values.name,
          data: new TButtonCard([]),
          weight: 1,
        }),
      })
        .then((res) => res.json())
        .then((data) => {
          toggle();
          onMutate();
          toast(`Added Button Card`, {
            type: "success",
          });
        })
        .catch((e) => {
          toast("Error adding Button Card", {
            type: "error",
          });
        });
    },
  });

  // TODO: Add demoLock functionality to shadcn buttons
  return (
    <div className="dark">
      <form onSubmit={formik.handleSubmit}>
        <InputContainer>
          <label htmlFor="name">Card Title</label>
          <input
            type="text"
            name="name"
            onChange={formik.handleChange}
            value={formik.values.name}
          ></input>
        </InputContainer>
        {/* <Button type="submit" demoLock>
        Create Button Card
      </Button>
      <button onClick={toggle}>Cancel</button> */}
        <Button
          type="submit"
          className="dark:bg-slate-700 dark:text-slate-50 dark:hover:bg-slate-700/40"
        >
          Create
        </Button>
        <Button onClick={toggle} variant="secondary">
          Cancel
        </Button>
      </form>
    </div>
  );
}
