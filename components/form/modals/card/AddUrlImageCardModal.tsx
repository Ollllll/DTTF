import { toast } from "react-toastify";
import { TUrlImageCard } from "../../../../lib/types/DashboardCard";
import UrlImageCardForm from "../../forms/UrlImageCardForm";

type Props = {
  dashboardId: string;
  onMutate: () => void;
  toggle: () => void;
};

export default function AddUrlImageCardModal({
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
        data: new TUrlImageCard(values.url, values.alt),
        weight: 1,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        toggle();
        onMutate();
        toast(`Added Image Card`, {
          type: "success",
        });
      })
      .catch((e) => {
        toast("Error adding Image Card", {
          type: "error",
        });
      });
  }

  return <UrlImageCardForm onSubmit={onSubmit} onCancel={toggle} />;
}
