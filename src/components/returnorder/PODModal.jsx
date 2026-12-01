
import React, { useState } from "react";
import {
  Modal,
  ModalBody,
  Button,
  Input,
} from "reactstrap";
import Select from "react-select";
import { MdClose } from "react-icons/md";

const PreviousDatesPODModal = ({
  isOpen,
  toggle,
  vendorOptions = [],
  onDownload,
}) => {
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedVendor, setSelectedVendor] = useState(null);

  const handlePODModalDownload2026 = () => {
    if (selectedDate && selectedVendor) {
      onDownload?.({
        date: selectedDate,
        vendor: selectedVendor,
      });
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      toggle={toggle}
      centered
      size="sm"
      backdrop="static"
    >
      <ModalBody className="p-4">

        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h6 className="mb-0">
            Delivered on Previous Dates (PODs)
          </h6>

          <MdClose
            size={23}
            onClick={toggle}
            style={{
              cursor: "pointer",
              color: "#94a3b8",
            }}
          />
        </div>

        {/* Date Picker */}
        <div className="mb-2">
          <Input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            max={new Date().toISOString().split("T")[0]}
            style={{
              height: "38px",
              borderRadius: "7px",
              border: "1px solid #e5e7eb",
              fontSize: "12px",
              color: selectedDate ? "#344054" : "#667085",
              boxShadow: "none",
            }}
          />
        </div>

        {/* Vendor Dropdown */}
        <div className="mb-3">
          <Select
            options={vendorOptions}
            value={selectedVendor}
            onChange={setSelectedVendor}
            placeholder="Select Vendor"
            isClearable
            styles={{
              control: (base) => ({
                ...base,
                minHeight: "38px",
                borderRadius: "7px",
                borderColor: "#e5e7eb",
                boxShadow: "none",
                fontSize: "12px",
              }),
              placeholder: (base) => ({
                ...base,
                color: "#344054",
              }),
              indicatorSeparator: () => ({
                display: "none",
              }),
              menu: (base) => ({
                ...base,
                zIndex: 9999,
                fontSize: "12px",
              }),
            }}
          />
        </div>

        {/* Download */}
        <div className="text-center mt-3">
          <Button
            color="light"
            outline
            size="sm"
            disabled={!selectedDate || !selectedVendor}
            onClick={handlePODModalDownload2026}
          >
            Download POD
          </Button>
        </div>

      </ModalBody>
    </Modal>
  );
};

export default PreviousDatesPODModal;
