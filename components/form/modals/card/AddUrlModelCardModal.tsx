import { useFormik } from "formik";
import InputContainer from "../../InputContainer";
import { TUrlModelCard } from "../../../../lib/types/DashboardCard";
import UrlModelCardForm from "../../forms/UrlModelCardForm";
import { toast } from "react-toastify";

type Props = {
  dashboardId: string;
  onMutate: () => void;
  toggle: () => void;
};

export default function AddUrlModelCardModal({
  dashboardId,
  onMutate,
  toggle,
}: Props) {
  function onSubmit(values: any) {
    fetch(`/api/dashboards/${dashboardId}/cards`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: values.name,
        data: new TUrlModelCard(values.url, values.alt),
        weight: 1,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        toggle();
        onMutate();
        toast(`Added Model Card`, {
          type: "success",
        });
      })
      .catch((e) => {
        toast("Error adding Model Card", {
          type: "error",
        });
      });
  }

  return <UrlModelCardForm onSubmit={onSubmit} onCancel={toggle} />;
}
