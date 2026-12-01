import React from "react";
import { Button } from "reactstrap";
import { FiRefreshCw } from "react-icons/fi";
import { FaUserTie } from "react-icons/fa";

const InfoBar = () => {
  return (
    <div className="d-flex align-items-center justify-content-between bg-light rounded p-2">
      <div className="d-flex align-items-center gap-2">
        <FaUserTie size={25} className="text-st" />

        <small className="text-secondary">
          Has an executive arrived &amp; started scanning packages?
        </small>
      </div>

      <Button
        color="primary"
        size="sm"
        className="d-flex align-items-center gap-2"
      >
        <FiRefreshCw size={14} />
        <small className="fw-semibold">
          Check Updates and OTC
        </small>
      </Button>
    </div>
  );
};

export default InfoBar;