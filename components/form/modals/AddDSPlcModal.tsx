import React, { useState } from "react";
import { useFormik } from "formik";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import InputContainer from "@/components/form/InputContainer";
import Modal from "@/components/modals/Modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
type Props = {
  onMutate: () => void;
  toggle: () => void;
};

type FormValues = {
  ip: string;
  name: string;
  communication: string;
  PlcSerialNumber: string;
  CpuNumber: string;
};

// const Button = ({ type, demoLock, children }: { type: "submit" | "button"; demoLock?: boolean; children: React.ReactNode }) => (
//   <button type={type} disabled={demoLock} style={{ marginRight: "10px" }}>
//     {children}
//   </button>
// );

export default function AddDSPlcModal({ onMutate, toggle }: Props) {
  const [loading, setLoading] = useState<boolean>(false);
  const formik = useFormik<FormValues>({
    initialValues: {
      ip: "",
      name: "",
      communication: "OPCUA",
      PlcSerialNumber: "Unknown",
      CpuNumber: "Unknown",
    },
    onSubmit: (values) => {
      console.log(values);
      setLoading(true);
      const requestOptions = {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      };
      const url = `/api/external/digitaltwinservice/Database/AddPLC?ip=${encodeURIComponent(values.ip)}&name=${encodeURIComponent(values.name)}&communication=${encodeURIComponent(values.communication)}&PlcSerialNumber=${encodeURIComponent(values.PlcSerialNumber)}&CpuNumber=${encodeURIComponent(values.CpuNumber)}`;
      fetch(url, requestOptions)
        .then((response) => response.json())
        .then((data) => {
          toggle();
          onMutate();
          toast(`Added PLC ${data.name}`, {
            type: "success",
          });
        })
        .catch((e) => {
          console.error(e);
          toast("Error adding PLC", {
            type: "error",
          });
        })
        .finally(() => setLoading(false));
    },
  });

  return (
    <form onSubmit={formik.handleSubmit}>
      <InputContainer>
        <label htmlFor="ip">IP Address</label>
        <Input
          placeholder="eg. 10.0.0.1"
          type="text"
          name="ip"
          onChange={formik.handleChange}
          value={formik.values.ip}
        />
      </InputContainer>
      <InputContainer>
        <label htmlFor="name">Name</label>
        <Input
          placeholder="eg. My awesome PLC"
          type="text"
          name="name"
          onChange={formik.handleChange}
          value={formik.values.name}
        />
      </InputContainer>
      <InputContainer>
        <label htmlFor="communication">Communication Type</label>
        <Input
          placeholder="OPCUA"
          type="text"
          name="communication"
          onChange={formik.handleChange}
          value={formik.values.communication}
        />
      </InputContainer>
      <InputContainer>
        <label htmlFor="PlcSerialNumber">PLC Serial Number</label>
        <Input
          placeholder="Unknown"
          type="text"
          name="PlcSerialNumber"
          onChange={formik.handleChange}
          value={formik.values.PlcSerialNumber}
        />
      </InputContainer>
      <InputContainer>
        <label htmlFor="CpuNumber">CPU Number</label>
        <Input
          placeholder="Unknown"
          type="text"
          name="CpuNumber"
          onChange={formik.handleChange}
          value={formik.values.CpuNumber}
        />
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
          {loading ? "Adding PLC..." : "Add PLC"}
        </Button>
      </div>
    </form>
  );
}
