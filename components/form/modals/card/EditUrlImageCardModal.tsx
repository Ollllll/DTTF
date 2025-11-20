import { toast } from "react-toastify";
import {
  TTwtichCard,
  TUrlImageCard,
} from "../../../../lib/types/DashboardCard";
import UrlImageCard from "../../../dashboard/cards/UrlImageCard";
import Modal from "../../../modals/Modal";
import TwitchCardForm from "../../forms/TwitchCardForm";
import UrlImageCardForm from "../../forms/UrlImageCardForm";

type Props = {
  dashboardId: string;
  onMutate: () => void;
  toggle: () => void;
  cardId: string;
  title: string;
  data: TUrlImageCard;
  isOpen: boolean;
};

export default function EditUrlImageCardModal({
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
        data: new TUrlImageCard(values.url, values.alt),
        weight: 1,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        toggle();
        onMutate();
        toast(`Edited Image (URL) Card`, {
          type: "success",
        });
      })
      .catch((e) => {
        toast("Error editing Image (URL) Card", {
          type: "error",
        });
      });
  }

  return (
    <Modal
      isOpen={isOpen}
      toggle={toggle}
      closButton={false}
      title="Edit Image (URL) Card"
    >
      <UrlImageCardForm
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
