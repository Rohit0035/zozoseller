
import React, { useState } from "react";
import { Alert, Button } from "reactstrap";
import { FiAlertTriangle, FiX } from "react-icons/fi";

const SuspiciousReturnAlert = () => {
    const [showAnnouncement, setShowAnnouncement] = useState(true);

    const youtubeUrl = "https://www.youtube.com/";

    if (!showAnnouncement) return null;

    return (
        <Alert
           
            className="d-flex bg-light border-0 align-items-center justify-content-between rounded-3 py-2 px-3 mb-0"
        >
            <div className="d-flex align-items-center flex-wrap gap-2">

                <FiAlertTriangle
                    size={21}
                    color="#ffad24"
                    fill="#ffad24"
                    className="flex-shrink-0 me-1"
                />
                <span className="fw-semibold text-dark small">
                    Suspicious return? Don’t accept it without checking.
                </span>

                <span className="text-secondary small">
                    Use On-Demand Open Box Delivery (OBD) to inspect any returned
                    item  on the spot.
                </span>

                <Button
                    color="link"
                    href={youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary btn-sm fw-semibold text-decoration-none p-0 small ms-2"
                >
                    Watch how it works
                </Button>

            </div>

            <Button
                color="link"
                onClick={() => setShowAnnouncement(false)}
                className="text-dark p-0 border-0 text-decoration-none ms-2"
                aria-label="Close"
                title="Close"
            >
                <FiX size={20} />
            </Button>

        </Alert>
    );
};

export default SuspiciousReturnAlert;
