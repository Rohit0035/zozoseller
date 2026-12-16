
import React, { useState } from "react";
import {
    Offcanvas,
    OffcanvasHeader,
    OffcanvasBody,
    Button,
    Table,
    UncontrolledTooltip,
    Badge,
} from "reactstrap";

import {
    MdInfoOutline,
    MdInventory2,
    MdCurrencyRupee,
    MdClose,
} from "react-icons/md";

import PerfectScrollbar from "react-perfect-scrollbar";

const ReasonSidebar = ({ isOpen, toggle }) => {
    const [selectedReason, setSelectedReason] = useState(0);

    const reasons = [
        {
            name: "QUALITY ISSUE",
            share: "100.00%",
            returns: 1,
            refunds: 1,
            subReasons: [
                {
                    name: "QUALITY NOT AS EXPECTED",
                    share: "100.00%",
                    returns: 1,
                    refunds: 1,
                },
            ],
        },
        {
            name: "WRONG PRODUCT",
            share: "0.00%",
            returns: 0,
            refunds: 0,
            subReasons: [
                {
                    name: "PRODUCT DIFFERENT FROM IMAGE",
                    share: "0.00%",
                    returns: 0,
                    refunds: 0,
                },
            ],
        },
    ];

    const Info = ({ id, text }) => (
        <>
            <MdInfoOutline
                id={id}
                className="text-primary ms-1"
                style={{ cursor: "pointer", verticalAlign: "middle" }}
            />
            <UncontrolledTooltip target={id} placement="top">
                {text}
            </UncontrolledTooltip>
        </>
    );

    return (
        <Offcanvas
            isOpen={isOpen}
            toggle={toggle}
            direction="end"
            backdrop={true}
            scrollable={false}
            style={{ width: "95vw", maxWidth: "1200px" }}
        >
            <OffcanvasHeader className="border-bottom">
                <div className="d-flex align-items-center gap-2">
                    <span className="text-primary fw-semibold">
                        ZRTBS326002F
                    </span>
                    <span className="text-muted">&gt;</span>
                    <span>Reason wise breakup</span>
                    <Button close onClick={toggle} />

                </div>

            </OffcanvasHeader>

            <OffcanvasBody className="p-0">
                <PerfectScrollbar
                    options={{
                        suppressScrollX: false,
                        wheelPropagation: false,
                    }}
                    style={{ height: "100%" }}
                >
                    <div className="p-3">

                        {/* Summary section */}
                        <div className="row border-bottom pb-3 mb-3">

                            <div className="col-md-6">
                                <div className="d-flex align-items-center gap-3">
                                    <MdInventory2 size={22} className="text-secondary" />

                                    <div>
                                        <div className="fw-semibold small">
                                            Returns
                                            <Info
                                                id="returnsInfo"
                                                text="Total buyer return units and amount"
                                            />
                                        </div>
                                        <small className="text-muted">(Buyer returns)</small>
                                    </div>

                                    <div className="ms-auto text-center">
                                        <div className="text-primary fw-semibold">
                                            1 Units
                                        </div>
                                        <small>₹1,252</small>
                                    </div>

                                    <div className="text-center ms-3">
                                        <div className="text-primary fw-semibold">
                                            100%
                                        </div>
                                        <small>
                                            Return %
                                            <Info
                                                id="returnPercent"
                                                text="Percentage of returned units"
                                            />
                                        </small>
                                    </div>
                                </div>

                                <hr />

                                <div className="d-flex align-items-center gap-3">
                                    <MdCurrencyRupee
                                        size={22}
                                        className="text-secondary"
                                    />

                                    <div>
                                        <div className="fw-semibold small">
                                            Refunds
                                            <Info
                                                id="refundInfo"
                                                text="Total refund request details"
                                            />
                                        </div>
                                        <small className="text-muted">
                                            (Returns with refund request)
                                        </small>
                                    </div>

                                    <div className="ms-auto text-center">
                                        <div className="text-primary fw-semibold">
                                            1 Units
                                        </div>
                                        <small>₹1,252</small>
                                    </div>

                                    <div className="text-center ms-3">
                                        <div className="text-primary fw-semibold">
                                            100%
                                        </div>
                                        <small>
                                            Refund %
                                            <Info
                                                id="refundPercent"
                                                text="Percentage of refunded units"
                                            />
                                        </small>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Reason and sub-reason tables */}
                        <div className="row g-0 border">

                            {/* Reason table */}
                            <div className="col-md-6 border-end">

                                <div className="bg-light border-bottom p-2">
                                    <div className="row small text-secondary fw-semibold">
                                        <div className="col-5">
                                            Reasons
                                            <Info
                                                id="reasonInfo"
                                                text="Main return reasons"
                                            />
                                        </div>
                                        <div className="col-2"> % Share </div>
                                        <div className="col-2 text-center">Returns</div>
                                        <div className="col-3 text-center">Refunds</div>
                                    </div>
                                </div>

                                <div style={{ height: "350px" }}>
                                    <PerfectScrollbar
                                        options={{ suppressScrollX: false }}
                                        style={{ height: "100%" }}
                                    >
                                        <Table hover responsive className="mb-0 small">
                                            <tbody>
                                                {reasons.map((reason, index) => (
                                                    <tr
                                                        key={reason.name}
                                                        onClick={() => setSelectedReason(index)}
                                                        className={
                                                            selectedReason === index
                                                                ? "table-primary"
                                                                : ""
                                                        }
                                                        style={{ cursor: "pointer" }}
                                                    >
                                                        <td className="fw-medium">
                                                            {reason.name}
                                                        </td>
                                                        <td>{reason.share}</td>
                                                        <td>
                                                            {reason.returns} units
                                                            <br />
                                                            ₹1,252
                                                        </td>
                                                        <td>
                                                            {reason.refunds} units
                                                            <br />
                                                            ₹1,252
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </Table>
                                    </PerfectScrollbar>
                                </div>
                            </div>

                            {/* Sub reason table */}
                            <div className="col-md-6">

                                <div className="bg-light border-bottom p-2">
                                    <div className="row small text-secondary fw-semibold">
                                        <div className="col-5">
                                            Sub-reasons for
                                            <br />
                                            {reasons[selectedReason].name}
                                            <Info
                                                id="subReasonInfo"
                                                text="Detailed breakup of the selected reason"
                                            />
                                        </div>
                                        <div className="col-2">% Share</div>
                                        <div className="col-2 text-center">Returns</div>
                                        <div className="col-3 text-center">Refunds</div>
                                    </div>
                                </div>

                                <div style={{ height: "350px" }}>
                                    <PerfectScrollbar
                                        options={{ suppressScrollX: false }}
                                        style={{ height: "100%" }}
                                    >
                                        <Table hover responsive className="mb-0 small">
                                            <tbody>
                                                {reasons[selectedReason].subReasons.map(
                                                    (subReason) => (
                                                        <tr key={subReason.name}>
                                                            <td>{subReason.name}</td>
                                                            <td>{subReason.share}</td>
                                                            <td>
                                                                {subReason.returns} units
                                                                <br />
                                                                ₹1,252
                                                            </td>
                                                            <td>
                                                                {subReason.refunds} units
                                                                <br />
                                                                ₹1,252
                                                            </td>
                                                        </tr>
                                                    )
                                                )}
                                            </tbody>
                                        </Table>
                                    </PerfectScrollbar>
                                </div>
                            </div>

                        </div>
                    </div>
                </PerfectScrollbar>
            </OffcanvasBody>
        </Offcanvas>
    );
};

export default ReasonSidebar;
