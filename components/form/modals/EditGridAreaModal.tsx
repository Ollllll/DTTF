import { useFormik } from "formik";
import { toast } from "react-toastify";
import { TGridArea } from "../../../lib/types/DashboardCard";
import Modal from "../../modals/Modal";
import FormWrapper from "../forms/FormWrapper";
import InputContainer from "../InputContainer";

type Props = {
  dashboardId: string;
  onMutate: () => void;
  toggle: () => void;
  isOpen: boolean;
  cardId: string;
  gridArea?: TGridArea;
};

export default function EditGridAreaModal({
  dashboardId,
  onMutate,
  toggle,
  cardId,
  isOpen,
  gridArea,
}: Props) {
  const formik = useFormik({
    initialValues: gridArea
      ? {
          columnStart: gridArea.columnStart,
          columnEnd: gridArea.columnEnd,
          rowStart: gridArea.rowStart,
          rowEnd: gridArea.rowEnd,
        }
      : {
          columnStart: 1,
          columnEnd: 1,
          rowStart: 1,
          rowEnd: 1,
        },
    onSubmit: onSubmit,
  });

  function onSubmit(values: any) {
    fetch(`/api/dashboards/${dashboardId}/cards/${cardId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        gridArea: {
          columnStart: values.columnStart,
          columnEnd: values.columnEnd,
          rowStart: values.rowStart,
          rowEnd: values.rowEnd,
        },
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        toggle();
        onMutate();
        toast(`Edited Grid Area`, {
          type: "success",
        });
      })
      .catch((e) => {
        toast("Error editing Grid Area", {
          type: "error",
        });
      });
  }

  return (
    <Modal
      isOpen={isOpen}
      toggle={toggle}
      closButton={false}
      title="Edit Grid Area"
    >
      <FormWrapper formik={formik} onCancel={toggle}>
        <InputContainer>
          <label htmlFor="columnStart">
            Start Column (first column to fill)
          </label>
          <input
            type="number"
            name="columnStart"
            onChange={formik.handleChange}
            value={formik.values.columnStart}
            placeholder="1"
          ></input>
        </InputContainer>
        <InputContainer>
          <label htmlFor="columnEnd">
            End Column (columnt to stretch to (non-inclusive))
          </label>
          <input
            type="number"
            name="columnEnd"
            onChange={formik.handleChange}
            value={formik.values.columnEnd}
            placeholder="1"
          ></input>
        </InputContainer>
        <InputContainer>
          <label htmlFor="rowStart">Start Row (first row to fill)</label>
          <input
            type="number"
            name="rowStart"
            onChange={formik.handleChange}
            value={formik.values.rowStart}
            placeholder="1"
          ></input>
        </InputContainer>
        <InputContainer>
          <label htmlFor="rowEnd">
            End Row (row to stretch to (non-inclusive))
          </label>
          <input
            type="number"
            name="rowEnd"
            onChange={formik.handleChange}
            value={formik.values.rowEnd}
            placeholder="1"
          ></input>
        </InputContainer>
      </FormWrapper>
    </Modal>
  );
}
