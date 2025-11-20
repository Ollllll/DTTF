import { toast } from "react-toastify";
import { TGraphCard } from "../../../../lib/types/DashboardCard";
import GraphCardForm from "../../forms/GraphCardForm";

type Props = {
  dashboardId: string;
  onMutate: () => void;
  toggle: () => void;
};

export default function AddGraphCardModal({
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
        data: new TGraphCard(values.nodeNames),
        weight: 1,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        toggle();
        onMutate();
        toast(`Added Graph Card`, {
          type: "success",
        });
      })
      .catch((e) => {
        toast("Error adding Graph Card", {
          type: "error",
        });
      });
  }

  return <GraphCardForm onSubmit={onSubmit} onCancel={toggle} />;
}
