import { useFormik } from "formik";
import InputContainer from "../../InputContainer";
import useModal from "../../../../lib/hooks/useModal";
import { TBlocklyCard, TButtonCard } from "../../../../lib/types/DashboardCard";
import BxPlus from "../../../icons/BxPlus";
import Modal from "../../../modals/Modal";
import Button from "../../Button";
import { toast } from "react-toastify";

type Props = {
  dashboardId: string;
  onMutate: () => void;
  toggle: () => void;
};

export default function AddBlocklyCardModal({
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
          data: new TBlocklyCard([], []),
          weight: 1,
        }),
      })
        .then((res) => res.json())
        .then((data) => {
          toggle();
          onMutate();
          toast(`Added Blockly Card`, {
            type: "success",
          });
        })
        .catch((e) => {
          toast("Error adding Blockly Card", {
            type: "error",
          });
        });
    },
  });
  return (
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
      <div className="flex justify-between">
        <Button type="submit" demoLock>
          Create Blockly Card
        </Button>
        <Button onClick={toggle}>Cancel</Button>
      </div>
    </form>
  );
}

// when you press on ADD CARD (red button top right) on a dashboard
