
import React from "react";
import {
    Modal,
    ModalBody,
    Button,
} from "reactstrap";

import { FiX } from "react-icons/fi";
import PerfectScrollbar from "react-perfect-scrollbar";
import "react-perfect-scrollbar/dist/css/styles.css";

const ReturnTrackingUpdates = ({
    isOpen,
    toggle,
    trackingId = "FMPR0997800445",
    updates = [],
}) => {

    const trackingData = updates.length
        ? updates
        : [
            {
                title: "Return Created",
                date: "31 Oct, 8:24 PM",
            },
            {
                title: "Return Approved",
                date: "31 Oct, 8:24 PM",
            },
            {
                title: "In Transit",
                date: "3 Nov, 7:01 PM",
                details: [
                    {
                        title: "Return is picked up from customer location",
                        location: "BARABANKI",
                        date: "3 Nov, 7:01 PM",
                    },
                    {
                        title: "In Transit to Lucknow",
                        location: "Lucknow",
                        date: "5 Nov, 10:21 AM",
                    },
                    {
                        title: "Scanned at Hub - In scan",
                        location: "Lucknow",
                        date: "5 Nov, 10:59 PM",
                    },
                    {
                        title: "In Transit to BENGALURU",
                        location: "BENGALURU",
                        date: "7 Nov, 6:04 AM",
                    },
                    {
                        title: "Scanned at Hub - In scan",
                        location: "BENGALURU",
                        date: "9 Nov, 12:48 PM",
                    },
                    {
                        title: "In Transit to BENGALURU",
                        location: "BENGALURU",
                        date: "13 Nov, 10:22 AM",
                    },
                ],
            },
            {
                title: "Return Delivered",
                date: "Expected delivery",
            },
        ];

    return (
        <Modal
            isOpen={isOpen}
            toggle={toggle}
            centered
            size="sm"
            backdrop={true}
            contentClassName="border rounded-4 shadow"
            style={{
                maxWidth: 430,
                width: "calc(100% - 20px)",
            }}
        >
            {/* Header */}
            <div className="d-flex align-items-center justify-content-between px-3 pt-3 pb-2">

                <div className="small fw-medium">
                    Tracking Updates: {trackingId}
                </div>

                <Button
                    color="light"
                    className="border rounded-circle p-0 d-flex align-items-center justify-content-center"
                    onClick={toggle}
                    style={{
                        width: 26,
                        height: 26,
                        minWidth: 26,
                    }}
                >
                    <FiX size={17} />
                </Button>

            </div>

            {/* Scrollable Timeline */}
            <ModalBody className="px-3 pt-2 pb-3">

                <PerfectScrollbar
                    options={{
                        suppressScrollX: true,
                    }}
                    style={{
                        maxHeight: 370,
                    }}
                >

                    <div className="position-relative ps-4 pe-1">

                        {/* Vertical Timeline Line */}
                        <div
                            className="position-absolute border-start border-primary"
                            style={{
                                left: 10,
                                top: 10,
                                bottom: 0,
                            }}
                        />

                        {trackingData.map((item, index) => (
                            <div
                                key={index}
                                className="position-relative mb-3"
                            >

                                {/* Timeline Marker */}
                                <span
                                    className="position-absolute rounded-circle border border-primary bg-white"
                                    style={{
                                        width: 10,
                                        height: 10,
                                        left: -19,
                                        top: 4,
                                        zIndex: 1,
                                    }}
                                />

                                {/* Status */}
                                <div className="small fw-normal">
                                    {item.title}
                                </div>

                                <div className="text-secondary small mb-2">
                                    {item.date}
                                </div>

                                {/* Detailed Updates */}
                                {item.details?.length > 0 && (
                                    <div className="bg-light rounded-3 p-2">

                                        {item.details.map(
                                            (detail, detailIndex) => (
                                                <div
                                                    key={detailIndex}
                                                    className={
                                                        detailIndex !==
                                                        item.details.length - 1
                                                            ? "border-bottom pb-2 mb-2"
                                                            : ""
                                                    }
                                                >

                                                    <div className="d-flex justify-content-between align-items-start gap-2">

                                                        <div className="small fw-semibold text-secondary">
                                                            {detail.title}
                                                        </div>

                                                        <div
                                                            className="text-secondary small text-end flex-shrink-0"
                                                            style={{
                                                                fontSize: 10,
                                                            }}
                                                        >
                                                            {detail.date}
                                                        </div>

                                                    </div>

                                                    <div
                                                        className="text-secondary small mt-1"
                                                        style={{
                                                            fontSize: 11,
                                                        }}
                                                    >
                                                        {detail.location}
                                                    </div>

                                                </div>
                                            )
                                        )}

                                    </div>
                                )}

                            </div>
                        ))}

                    </div>

                </PerfectScrollbar>

            </ModalBody>
        </Modal>
    );
};

export default ReturnTrackingUpdates;
