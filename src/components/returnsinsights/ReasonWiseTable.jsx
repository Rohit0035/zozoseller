
import React, { useId } from "react";
import {
    Table,
    Collapse,
} from "reactstrap";

import { UncontrolledTooltip } from "reactstrap";
import { FiInfo, FiX, FiPackage } from "react-icons/fi";

import PerfectScrollbar from "react-perfect-scrollbar";

const InfoTooltip = ({ text }) => {
    const id = useId().replace(/:/g, "");

    return (
        <>
            <FiInfo
                id={`reason-info-${id}`}
                size={14}
                className="text-primary ms-1"
                style={{ cursor: "pointer" }}
            />

            <UncontrolledTooltip
                target={`reason-info-${id}`}
                placement="top"
            >
                {text}
            </UncontrolledTooltip>
        </>
    );
};

const ReasonWiseTable = ({
    title,
    rows = [],
    totalReturns = 0,
    showAll = false,
    onSelect,
    selectedReason,
    subReasons = {},
}) => {

    const initialRows = rows.slice(0, 5);
    const additionalRows = rows.slice(5);

    const getShare = (value) => {
        if (!totalReturns) return "0.00";

        return (
            (Number(value || 0) / Number(totalReturns)) * 100
        ).toFixed(2);
    };

    const renderRows = (items) => (
        items.map((row) => (
            <tr
                key={row.id}
                style={{
                    backgroundColor:
                        selectedReason?.id === row.id
                            ? "#f1f7ff"
                            : "transparent",
                }}
            >
                <td className="small py-2">
                    {row.name}
                </td>

                <td className="small text-center py-2">
                    {getShare(row.returns)}%
                </td>

                <td className="small text-center py-2">
                    {Number(row.returns || 0).toLocaleString("en-IN")}
                </td>

                <td className="small text-center py-2">
                    {Number(row.refunds || 0).toLocaleString("en-IN")}
                </td>

                <td className="text-center py-2">
                    <button
                        type="button"
                        className="btn btn-sm btn-outline-primary"
                        onClick={() => onSelect?.(row)}
                    >
                        <FiPackage size={13} className="me-1" />
                        View Product
                    </button>
                </td>
            </tr>
        ))
    );

    const selectedSubReasons = selectedReason
        ? subReasons[selectedReason.name] || []
        : [];

    return (
        <div className="row g-3 h-100">

            {/* LEFT SIDE TABLE */}
            <div className={selectedReason ? "col-lg-7" : "col-12"}>
                <div className="border rounded h-100">

                    <PerfectScrollbar
                        options={{
                            suppressScrollX: true,
                            wheelPropagation: false,
                        }}
                        style={{ maxHeight: "360px" }}
                    >
                        <Table
                            bordered
                            hover
                            responsive
                            className="mb-0 align-middle"
                        >
                            <thead className="table-light">
                                <tr>
                                    <th className="small fw-normal text-secondary text-nowrap">
                                        {title}
                                        <InfoTooltip text="Shows the return reasons recorded for Zozokart orders." />
                                    </th>

                                    <th className="small fw-normal text-secondary text-center text-nowrap">
                                        % Share
                                        <InfoTooltip text="Percentage share against total returns." />
                                    </th>

                                    <th className="small fw-normal text-secondary text-center">
                                        Returns
                                    </th>

                                    <th className="small fw-normal text-secondary text-center">
                                        Refunds
                                    </th>

                                    <th className="small fw-normal text-secondary text-center">
                                        Action
                                    </th>
                                </tr>
                            </thead>

                            {rows.length > 0 && (
                                <tbody>
                                    {renderRows(initialRows)}
                                </tbody>
                            )}
                        </Table>

                        {rows.length === 0 && (
                            <div
                                className="d-flex justify-content-center align-items-center text-success small"
                                style={{ minHeight: "300px" }}
                            >
                                Yay! No returns in this period!
                            </div>
                        )}

                        <Collapse
                            isOpen={showAll && additionalRows.length > 0}
                        >
                            <Table bordered className="mb-0 align-middle">
                                <tbody>
                                    {renderRows(additionalRows)}
                                </tbody>
                            </Table>
                        </Collapse>

                    </PerfectScrollbar>
                </div>
            </div>

            {/* RIGHT SIDE DETAILS */}
            {selectedReason && (
                <div className="col-lg-5">
                    <div className="border rounded h-100">

                        {/* PANEL HEADER */}
                        <div className="d-flex justify-content-between align-items-center p-3 border-bottom">

                            <div>
                                <h6 className="mb-1">
                                    Product Details
                                </h6>

                                <small className="text-muted">
                                    {selectedReason.name}
                                </small>
                            </div>

                            <FiX
                                size={20}
                                style={{ cursor: "pointer" }}
                                onClick={() => onSelect?.(null)}
                            />

                        </div>

                        {/* SUMMARY */}
                        <div className="p-3 bg-light border-bottom">

                            <div className="row text-center">

                                <div className="col-4">
                                    <small className="text-muted">
                                        Returns
                                    </small>
                                    <h6 className="mb-0">
                                        {selectedReason.returns}
                                    </h6>
                                </div>

                                <div className="col-4">
                                    <small className="text-muted">
                                        Refunds
                                    </small>
                                    <h6 className="mb-0">
                                        {selectedReason.refunds}
                                    </h6>
                                </div>

                                <div className="col-4">
                                    <small className="text-muted">
                                        Share
                                    </small>
                                    <h6 className="mb-0">
                                        {getShare(selectedReason.returns)}%
                                    </h6>
                                </div>

                            </div>
                        </div>

                        {/* SUB REASONS */}
                        <div className="p-3">

                            <h6 className="mb-3">
                                Sub Reasons
                            </h6>

                            <PerfectScrollbar
                                options={{
                                    suppressScrollX: true,
                                }}
                                style={{ maxHeight: "230px" }}
                            >

                                {selectedSubReasons.length > 0 ? (

                                    selectedSubReasons.map((item) => (
                                        <div
                                            key={item.id}
                                            className="border rounded p-2 mb-2"
                                        >
                                            <div className="d-flex justify-content-between align-items-center">

                                                <div>
                                                    <div className="small fw-semibold">
                                                        {item.name}
                                                    </div>

                                                    <small className="text-muted">
                                                        Returns: {item.returns}
                                                    </small>
                                                </div>

                                                <div className="text-end">
                                                    <small className="text-muted">
                                                        Refunds
                                                    </small>

                                                    <div className="small fw-semibold">
                                                        {item.refunds}
                                                    </div>
                                                </div>

                                            </div>
                                        </div>
                                    ))

                                ) : (

                                    <div className="text-center text-muted small py-4">
                                        No sub-reason details available.
                                    </div>

                                )}

                            </PerfectScrollbar>

                        </div>

                    </div>
                </div>
            )}

        </div>
    );
};

export default ReasonWiseTable;
