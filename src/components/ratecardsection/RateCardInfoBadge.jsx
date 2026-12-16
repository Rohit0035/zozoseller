
import React, { useState } from "react";
import { Alert, Button } from "reactstrap";
import { FiInfo, FiX } from "react-icons/fi";

const RateCardInfoBadge = () => {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <Alert
      color="info"
      className="d-flex align-items-center justify-content-between gap-3 mb-3 mt-3 py-2 px-3"
      style={{
        backgroundColor: "#eff8ff",
        border: "1px solid #cfe8ff",
        color: "#245b80",
      }}
    >
      <div className="d-flex align-items-center gap-2">
        <FiInfo size={19} className="flex-shrink-0" />

        <div className="small">
          <strong className="me-1">Rate Card Information:</strong>
          Rate cards may vary across sellers/listings based on multiple
          factors such as product category, seller tier, etc. 
        </div>
      </div>

      <Button
        close
        className="flex-shrink-0"
        aria-label="Close rate card information"
        onClick={() => setVisible(false)}
      />
    </Alert>
  );
};

export default RateCardInfoBadge;
