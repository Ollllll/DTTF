import { toast } from "react-toastify";
import { TTwtichCard } from "../../../../lib/types/DashboardCard";
import TwitchCardForm from "../../forms/TwitchCardForm";

type Props = {
  dashboardId: string;
  onMutate: () => void;
  toggle: () => void;
};

export default function AddTwitchCardModal({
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
        data: new TTwtichCard(values.streamer),
        weight: 1,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        toggle();
        onMutate();
        toast(`Added Twitch Card`, {
          type: "success",
        });
      })
      .catch((e) => {
        toast("Error adding Twitch Card", {
          type: "error",
        });
      });
  }

  return <TwitchCardForm onSubmit={onSubmit} onCancel={toggle} />;
}
