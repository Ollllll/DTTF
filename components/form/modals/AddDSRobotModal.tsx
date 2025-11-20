import React, { useState } from "react";
import { useFormik } from "formik";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
type Props = {
  onMutate: () => void;
  toggle: () => void;
};

type FormValues = {
  robotName: string;
  robotIp: string;
  robotType: "dexarm" | "mecharm";
};

const InputContainer = ({ children }: { children: React.ReactNode }) => (
  <div style={{ marginBottom: "10px" }}>{children}</div>
);

// const Button = ({ type, demoLock, children }: { type: "submit" | "button"; demoLock?: boolean; children: React.ReactNode }) => (
//   <button type={type} disabled={demoLock} style={{ marginRight: "10px" }}>
//     {children}
//   </button>
// );

export default function AddDSRobotModal({ onMutate, toggle }: Props) {
  const [loading, setLoading] = useState<boolean>(false);
  const formik = useFormik<FormValues>({
    initialValues: {
      robotName: "",
      robotIp: "",
      robotType: "dexarm",
    },
    onSubmit: (values) => {
      setLoading(true);
      const requestOptions = {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      };
      const url = `/api/external/digitaltwinservice/Database/AddRobot?name=${encodeURIComponent(values.robotName)}&ip=${encodeURIComponent(values.robotIp)}&type=${encodeURIComponent(values.robotType)}`;

      fetch(url, requestOptions)
        .then((response) => response.json())
        .then((data) => {
          toggle();
          onMutate();
          toast(`Added Robot`, {
            type: "success",
          });
        })
        .catch((e) => {
          console.error(e);
          toast("Error adding Robot", {
            type: "error",
          });
        })
        .finally(() => setLoading(false));
    },
  });

  return (
    <form onSubmit={formik.handleSubmit}>
      <InputContainer>
        <label htmlFor="robotName">Name</label>
        <Input
          type="text"
          name="robotName"
          onChange={formik.handleChange}
          value={formik.values.robotName}
        />
      </InputContainer>
      <InputContainer>
        <label htmlFor="robotIp">IP</label>
        <Input
          type="text"
          name="robotIp"
          placeholder="e.g. http://10.0.0.1:5001"
          onChange={formik.handleChange}
          value={formik.values.robotIp}
        />
      </InputContainer>
      <InputContainer>
        <label htmlFor="robotType">Type</label>
        <select
          name="robotType"
          value={formik.values.robotType}
          onChange={formik.handleChange}
          style={{ display: "block" }}
        >
          <option value="dexarm">dexarm</option>
          <option value="mecharm">mecharm</option>
        </select>
      </InputContainer>
      <div className="flex justify-end space-x-2">
        <Button
          type="button"
          variant="outline"
          onClick={() => toggle()}
          disabled={loading}
        >
          Cancel
        </Button>
        <Button type="submit" disabled={loading}>
          {loading ? "Adding Robot..." : "Add Robot"}
        </Button>
      </div>
    </form>
  );
}
