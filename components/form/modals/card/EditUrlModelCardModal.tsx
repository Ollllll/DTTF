import { toast } from "react-toastify";
import { TUrlModelCard } from "../../../../lib/types/DashboardCard";
import Modal from "../../../modals/Modal";
import UrlModelCardForm from "../../forms/UrlModelCardForm";

type Props = {
  dashboardId: string;
  onMutate: () => void;
  toggle: () => void;
  cardId: string;
  title: string;
  data: TUrlModelCard;
  isOpen: boolean;
};

export default function EditUrlModelCardModal({
  dashboardId,
  onMutate,
  toggle,
  cardId,
  title,
  data,
  isOpen,
}: Props) {
  function onSubmit(values: any) {
    fetch(`/api/dashboards/${dashboardId}/cards/${cardId}`, {
      method: "PUT",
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
        toast(`Edited Model (URL) Card`, {
          type: "success",
        });
      })
      .catch((e) => {
        toast("Error editing Model (URL) Card", {
          type: "error",
        });
      });
  }

  return (
    <Modal
      isOpen={isOpen}
      toggle={toggle}
      closButton={false}
      title="Edit Model (URL) Card"
    >
      <UrlModelCardForm
        onSubmit={onSubmit}
        onCancel={toggle}
        initialValues={{
          name: title,
          url: data?.url,
          alt: data?.alt,
        }}
      />
    </Modal>
  );
}
