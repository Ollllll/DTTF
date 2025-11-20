import React from "react";
import ButtonGroup from "../../buttons/ButtonGroup";
import { Button } from "@/components/ui/button";

type Props = {
  formik: any;
  onCancel?: () => void;
  children: React.ReactNode;
  loading?: boolean;
  submitText?: string;
};

export default function FormWrapper({
  formik,
  onCancel,
  children,
  loading,
  submitText = "Submit",
}: Props) {
  return (
    <form onSubmit={formik.handleSubmit}>
      {children}
      {/*
      <ButtonGroup className="mt-4">
        <Button type="submit" demoLock>
          {submitText}
        </Button>
        {onCancel && <Button onClick={onCancel}>Cancel</Button>}
      </ButtonGroup>
      */}

      <div className="flex justify-end space-x-2">
        <Button
          type="button"
          variant="outline"
          // TODO: Temporary, this file will be removed after changing UI of all
          // modals
          onClick={() => false}
          disabled={loading}
        >
          Cancel
        </Button>
        <Button type="submit" disabled={loading}>
          {loading ? "Creating..." : "Create"}
        </Button>
      </div>
    </form>
  );
}
