import { useFormik } from "formik";
import InputContainer from "../../InputContainer";
import { TUrlImageCard } from "../../../../lib/types/DashboardCard";
import Button from "../../Button";
import { toast } from "react-toastify";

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
  const formik = useFormik({
    initialValues: {
      name: "",
      url: "",
      alt: "",
    },
    onSubmit: (values) => {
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
      <InputContainer>
        <label htmlFor="url">Image URL</label>
        <input
          type="text"
          name="url"
          onChange={formik.handleChange}
          value={formik.values.url}
        ></input>
      </InputContainer>
      <InputContainer>
        <label htmlFor="alt">Image Description (alternative text)</label>
        <input
          type="text"
          name="alt"
          onChange={formik.handleChange}
          value={formik.values.alt}
        ></input>
      </InputContainer>
      <Button type="submit" demoLock>
        Create Image Card
      </Button>
      <button onClick={toggle}>Cancel</button>
    </form>
  );
}
