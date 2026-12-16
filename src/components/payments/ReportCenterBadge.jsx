import React, { useState } from "react";
import { Alert } from "reactstrap";
import { FiInfo } from "react-icons/fi";
import { IoClose } from "react-icons/io5";
import { Link } from "react-router-dom";

const ReportCenterBadge = ({
    onReportClick,
}) => {
    const [isVisible, setIsVisible] = useState(true);

    if (!isVisible) return null;

    return (
        <Alert
            color="light"
            className="border rounded-3 d-flex align-items-center justify-content-between py-2 px-2 mb-3"
        >
            <div className="d-flex align-items-center gap-2">
                <FiInfo className="text-primary flex-shrink-0" />

                <small className="text-dark">
                    Details of payments before Jul'26 can be found through
                    Report Centre &gt; Request New Report &gt; Payments Reports
                    &gt; Financial Year Report
                </small>
            </div>

            <div className="d-flex align-items-center gap-3 ms-3 flex-shrink-0">
                <Link
                    href="/payment-report"
                    onClick={(e) => {
                        e.preventDefault();
                        onReportClick?.();
                    }}
                    className="text-primary text-decoration-none text-nowrap small"
                >
                    Go to Report Centre
                </Link>

                <button
                    type="button"
                    className="btn p-0 border-0"
                    onClick={() => setIsVisible(false)}
                    aria-label="Close"
                >
                    <IoClose size={18} />
                </button>
            </div>
        </Alert>
    );
};

export default ReportCenterBadge;