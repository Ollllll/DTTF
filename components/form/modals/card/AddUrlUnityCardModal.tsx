import { TUrlUnityCard } from "../../../../lib/types/DashboardCard";
import { toast } from "react-toastify";
import UrlUnityCardForm from "../../forms/UrlUnityCardForm";

type Props = {
  dashboardId: string;
  onMutate: () => void;
  toggle: () => void;
};

export default function AddUrlUnityCardModal({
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
        data: new TUrlUnityCard(
          values.frameworkUrl,
          values.loaderUrl,
          values.buildUrl,
          values.dataUrl,
        ),
        weight: 1,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        toggle();
        onMutate();
        toast(`Added Unity Card`, {
          type: "success",
        });
      })
      .catch((e) => {
        toast("Error adding Unity Card", {
          type: "error",
        });
      });
  }

  return <UrlUnityCardForm onSubmit={onSubmit} onCancel={toggle} />;
}
