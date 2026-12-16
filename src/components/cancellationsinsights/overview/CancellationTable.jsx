
import React from "react";
import {
    Table,
    Badge,
    UncontrolledTooltip
} from "reactstrap";

import PerfectScrollbar from "react-perfect-scrollbar";

import {
    FiTruck,
    FiPackage,
    FiDollarSign,
    FiInfo,
} from "react-icons/fi";

import {
    getPercentage,
    getDifference,
} from "../../../data/cancellationData";

const CancellationTable = ({ data }) => {

    const current = data.current;
    const previous = data.previous;

    const returnPercentage = getPercentage(
        current.returns,
        current.delivered
    );

    const refundPercentage = getPercentage(
        current.refunds,
        current.delivered
    );

    const rows = [
        {
            id: 1,
            title: "Delivered",
            icon: <FiTruck size={18} />,
            current: current.delivered,
            previous: previous.delivered,
            type: "units",
        },
        {
            id: 2,
            title: "Returns",
            subtitle: "(Buyer returns)",
            icon: <FiPackage size={18} />,
            current: current.returns,
            previous: previous.returns,
            percentage: returnPercentage,
            previousPercentage: getPercentage(
                previous.returns,
                previous.delivered
            ),
            type: "returns",
            tooltip:
                "Returns are currently in progress because it takes upto 30 days from sale date to collect all the returns.",
        },
        {
            id: 3,
            title: "Refunds",
            subtitle: "(Returns with refund request)",
            icon: <FiDollarSign size={18} />,
            current: current.refunds,
            previous: previous.refunds,
            percentage: refundPercentage,
            previousPercentage: getPercentage(
                previous.refunds,
                previous.delivered
            ),
            type: "refunds",
            tooltip:
                "Refunds are currently in progress because it takes upto 30 days after sale date to receive all the refunds.",
        },
    ];

    const getChangeText = (row) => {

        if (row.type === "units") {

            const difference = getDifference(
                row.current,
                row.previous
            );

            if (difference === 0) {
                return "No Change in Delivered units";
            }

            return difference > 0
                ? `Increase of ${difference} Delivered units`
                : `Decrease of ${Math.abs(difference)} Delivered units`;
        }

        const difference = Number(
            (row.percentage - row.previousPercentage).toFixed(2)
        );

        if (difference === 0) {
            return `No Change in ${row.title} %`;
        }

        return difference > 0
            ? `Increase of ${difference.toFixed(2)}% in ${row.title}`
            : `Decrease of ${Math.abs(difference).toFixed(2)}% in ${row.title}`;
    };

    return (
        <PerfectScrollbar
            options={{
                suppressScrollY: true,
                wheelPropagation: false,
            }}
            style={{ maxHeight: 400 }}
        >
            <div style={{ minWidth: "850px" }}>

                <Table bordered className="mb-0 align-middle">

                    <thead className="table-light">
                        <tr>
                            <th colSpan="2"></th>

                            <th className="text-center">
                                {data.currentDate}
                            </th>

                            <th>
                                What changed compared to {data.previousDate}?
                            </th>

                            <th className="text-center">
                                Trend for {data.currentDate}
                            </th>
                        </tr>
                    </thead>

                    <tbody>

                        {rows.map((row) => {

                            const tooltipId = `return-tooltip-${row.id}`;
                            const percentageTooltipId = `percentage-tooltip-${row.id}`;

                            return (
                                <tr key={row.id}>

                                    {/* Icon */}
                                    <td className="text-center text-secondary">
                                        {row.icon}
                                    </td>

                                    {/* Title and status */}
                                    <td>

                                        <div className="d-flex align-items-center flex-wrap gap-2">

                                            <span className="fw-semibold small">
                                                {row.title}
                                            </span>

                                            {row.type !== "units" && (
                                                <>
                                                    <FiInfo
                                                        id={tooltipId}
                                                        size={14}
                                                        className="text-primary"
                                                        style={{ cursor: "pointer" }}
                                                    />

                                                    <Badge
                                                        id={`${tooltipId}-badge`}
                                                        color="secondary"
                                                        pill
                                                        className="fw-normal"
                                                        style={{ cursor: "pointer" }}
                                                    >
                                                        ONGOING
                                                    </Badge>

                                                    <UncontrolledTooltip
                                                        placement="top"
                                                        target={tooltipId}
                                                        trigger="hover"
                                                        style={{
                                                            fontSize: "12px",
                                                            maxWidth: "280px",
                                                            textAlign: "left",
                                                            lineHeight: "1.5",
                                                        }}
                                                    >
                                                        {row.tooltip}
                                                    </UncontrolledTooltip>

                                                    <UncontrolledTooltip
                                                        placement="top"
                                                        target={`${tooltipId}-badge`}
                                                        trigger="hover"
                                                        style={{
                                                            fontSize: "12px",
                                                            maxWidth: "280px",
                                                            textAlign: "left",
                                                            lineHeight: "1.5",
                                                        }}
                                                    >
                                                        {row.tooltip}
                                                    </UncontrolledTooltip>
                                                </>
                                            )}

                                        </div>

                                        {row.subtitle && (
                                            <small className="text-muted">
                                                {row.subtitle}
                                            </small>
                                        )}

                                    </td>

                                    {/* Current and previous values */}
                                    <td className="text-center">

                                        <div className="text-primary fw-bold">
                                            {row.current}
                                        </div>

                                        <small className="text-muted">
                                            {row.previous}
                                        </small>

                                        {row.type !== "units" && (
                                            <div className="mt-1">

                                                <span className="text-primary fw-semibold">
                                                    {row.percentage}%
                                                </span>

                                                <div className="small text-muted">

                                                    {row.type === "returns"
                                                        ? "Return"
                                                        : "Refund"
                                                    } %

                                                    <FiInfo
                                                        id={percentageTooltipId}
                                                        size={12}
                                                        className="ms-1 text-primary"
                                                        style={{ cursor: "pointer" }}
                                                    />

                                                    <UncontrolledTooltip
                                                        placement="top"
                                                        target={percentageTooltipId}
                                                        trigger="hover"
                                                        style={{
                                                            fontSize: "12px",
                                                        }}
                                                    >
                                                        {row.type === "returns"
                                                            ? "Percentage of returned units compared to delivered units."
                                                            : "Percentage of refunded units compared to delivered units."
                                                        }
                                                    </UncontrolledTooltip>

                                                </div>

                                            </div>
                                        )}

                                    </td>

                                    {/* Change details */}
                                    <td>

                                        <div className="fw-semibold small">
                                            {getChangeText(row)}
                                        </div>

                                        <div className="small text-muted mt-1">

                                            {data.previousDate} : &nbsp;

                                            {row.type === "units"
                                                ? `${row.previous} Units`
                                                : `${row.previousPercentage}%`
                                            }

                                            {row.type !== "units" && (
                                                <Badge
                                                    color="secondary"
                                                    pill
                                                    className="ms-2 fw-normal"
                                                >
                                                    ONGOING
                                                </Badge>
                                            )}

                                        </div>

                                    </td>

                                    {/* Trend */}
                                    <td className="text-center text-muted">
                                        --
                                    </td>

                                </tr>
                            );
                        })}

                    </tbody>

                </Table>

            </div>
        </PerfectScrollbar>
    );
};

export default CancellationTable;
