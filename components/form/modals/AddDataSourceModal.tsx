import React, { useState } from "react";
import useModal from "@/lib/hooks/useModal";
import AddDSPlcModal from "@/components/form/modals/AddDSPlcModal";
import AddDSRobotModal from "@/components/form/modals/AddDSRobotModal";
import Modal from "@/components/modals/Modal";
import InputContainer from "@/components/form/InputContainer";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
type Props = {
  onMutate: () => void;
};

export default function AddDataSourceModal({ onMutate }: Props) {
  const { isOpen, toggle, setIsOpen } = useModal();

  // const [isOpen, setIsOpen] = useState<boolean>(false);
  const [deviceType, setDeviceType] = useState<"PLC" | "Robot">("PLC");

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button className="bg-blue-600 hover:bg-blue-700">Add Device</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add Device</DialogTitle>
        </DialogHeader>
        <div className="grid w-full gap-1.5">
          <Label htmlFor="deviceType">Device Type</Label>
          <select
            name="deviceType"
            value={deviceType}
            onChange={(e) => {
              setDeviceType(e.target.value as "PLC" | "Robot");
            }}
            style={{ display: "block" }}
          >
            <option value="PLC">PLC</option>
            <option value="Robot">Robot</option>
          </select>
        </div>

        {deviceType === "PLC" ? (
          <AddDSPlcModal toggle={toggle} onMutate={onMutate} />
        ) : (
          <AddDSRobotModal toggle={toggle} onMutate={onMutate} />
        )}
      </DialogContent>
    </Dialog>
  );
}
