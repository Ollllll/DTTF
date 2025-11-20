import { Button } from "@/components/ui/button";
import { useFormik } from "formik";
import { toast } from "react-toastify";
import {
  TDashboardCard,
  TRobotCard,
} from "../../../../lib/types/DashboardCard";
// import Button from "../../Button";
import InputContainer from "../../InputContainer";

type Props = {
  dashboardId: string;
  onMutate: () => void;
  toggle: () => void;
};

export default function AddRobotCardModal({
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
          data: new TRobotCard(), // Changed data
          weight: 1,
        }),
      })
        .then((res) => res.json())
        .then((data) => {
          toggle();
          onMutate();
          toast(`Added Robot Card`, {
            type: "success",
          });
        })
        .catch((e) => {
          toast("Error adding Robot Card", {
            type: "error",
          });
        });
    },
  });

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
          />
        </InputContainer>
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
