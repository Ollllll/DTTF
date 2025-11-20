import { toast } from "react-toastify";
import {
  TUrlModelCard,
  TUrlUnityCard,
} from "../../../../lib/types/DashboardCard";
import Modal from "../../../modals/Modal";
import UrlModelCardForm from "../../forms/UrlModelCardForm";
import UrlUnityCardForm from "../../forms/UrlUnityCardForm";

type Props = {
  dashboardId: string;
  onMutate: () => void;
  toggle: () => void;
  cardId: string;
  title: string;
  data: TUrlUnityCard;
  isOpen: boolean;
};

export default function EditUrlUnityCardModal({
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
        toast(`Edited Unity (URL) Card`, {
          type: "success",
        });
      })
      .catch((e) => {
        toast("Error editing Unity (URL) Card", {
          type: "error",
        });
      });
  }

  return (
    <Modal
      isOpen={isOpen}
      toggle={toggle}
      closButton={false}
      title="Edit Unity (URL) Card"
    >
      <UrlUnityCardForm
        onSubmit={onSubmit}
        onCancel={toggle}
        initialValues={{
          name: title,
          loaderUrl: data.loaderUrl,
          dataUrl: data.dataUrl,
          frameworkUrl: data.frameworkUrl,
          buildUrl: data.buildUrl,
        }}
      />
    </Modal>
  );
}
