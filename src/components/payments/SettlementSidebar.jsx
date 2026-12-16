
import React, { useState } from "react";

import {
    Offcanvas,
    OffcanvasHeader,
    OffcanvasBody,
    Accordion,
    AccordionItem,
    AccordionHeader,
    AccordionBody,
    UncontrolledTooltip,
    Button,
    Table,
} from "reactstrap";

import Select from "react-select";
import { DateRangePicker } from "react-date-range";
import { format } from "date-fns";

import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";

import {
    FiCalendar,
    FiChevronDown,
    FiInfo,
    FiExternalLink,
    FiDownload,
} from "react-icons/fi";
import { Link } from "react-router-dom";

// SETTLEMENT DATA
const settlementData = [
    {
        id: "net-sales",
        title: "Net Sales",
        amount: "₹14,514.00",
        details: [
            {
                description: "Product Sales",
                credit: "₹14,514.00",
                debit: "₹0.00",
                net: "₹14,514.00",
            },
        ],
    },
    {
        id: "marketplace-fees",
        title: "Marketplace fees",
        amount: "₹2,331.40",
        details: [
            {
                description: "Commission",
                credit: "₹25,154.26",
                debit: "₹21,316.86",
                net: "₹3,837.40",
                info: "Marketplace commission charged on eligible orders.",
            },
            {
                description: "Fixed Fee",
                credit: "₹0.00",
                debit: "₹10.00",
                net: "₹-10.00",
                info: "Fixed marketplace fee applied to the transaction.",
            },
            {
                description: "Reverse Shipping Fee",
                credit: "₹0.00",
                debit: "₹1,496.00",
                net: "₹-1,496.00",
                info: "Shipping charges associated with returned orders.",
            },
        ],
    },
    {
        id: "taxes",
        title: "Taxes",
        amount: "₹-4,057.87",
        details: [
            {
                description: "GST",
                credit: "₹0.00",
                debit: "₹3,984.08",
                net: "₹-3,984.08",
                info: "Goods and Services Tax adjustment.",
            },
            {
                description: "TCS",
                credit: "₹0.00",
                debit: "₹61.50",
                net: "₹-61.50",
                info: "Tax Collected at Source.",
            },
            {
                description: "TDS Income Tax",
                credit: "₹6.31",
                debit: "₹18.59",
                net: "₹-12.29",
                info: "Tax Deducted at Source adjustment.",
            },
        ],
    },
    {
        id: "ads-wallet",
        title: "Ads Wallet Topup",
        amount: "₹-2,513.02",
        details: [
            {
                description: "Wallet Topup",
                credit: "₹0.00",
                debit: "₹2,513.02",
                net: "₹-2,513.02",
                info: "Amount transferred to the advertising wallet.",
            },
        ],
    },
];

// PAYMENT TYPE OPTIONS
const paymentTypeOptions = [
    {
        value: "all",
        label: "Prepaid + Postpaid",
    },
    {
        value: "prepaid",
        label: "Prepaid",
    },
    {
        value: "postpaid",
        label: "Postpaid",
    },
];

const SettlementSidebar = ({ isOpen, toggle }) => {
    const [openAccordion, setOpenAccordion] = useState("");

    // PAYMENT TYPE
    const [paymentType, setPaymentType] = useState(
        paymentTypeOptions[0]
    );

    // DATE RANGE
    const [dateRange, setDateRange] = useState([
        {
            startDate: new Date(2026, 10, 7),
            endDate: new Date(2026, 11, 7),
            key: "selection",
        },
    ]);

    // DATE PICKER VISIBILITY
    const [showDatePicker, setShowDatePicker] = useState(false);

    const accordionToggle = (id) => {
        setOpenAccordion((prev) =>
            prev === id ? "" : id
        );
    };

    const formatRangeDate = (date) => {
        return format(date, "dd MMM yyyy");
    };

    const selectedStartDate = dateRange[0].startDate;
    const selectedEndDate = dateRange[0].endDate;

    const handleDateChange = (ranges) => {
        setDateRange([ranges.selection]);
    };

    const handleDownload = () => {
        console.log("Download settlement report", {
            paymentType: paymentType.value,
            startDate: format(selectedStartDate, "yyyy-MM-dd"),
            endDate: format(selectedEndDate, "yyyy-MM-dd"),
        });
    };

    const handlePreviousPayments = () => {
        console.log("Previous payments");
    };

    return (
        <Offcanvas
            isOpen={isOpen}
            toggle={toggle}
            direction="end"
            backdrop={true}
            scrollable={false}
            className="w-100"
            style={{ maxWidth: "630px" }}
        >
            {/* HEADER */}
            <OffcanvasHeader
                toggle={toggle}
                className="border-bottom py-3"
            >
                <span className="fw-medium fs-6">
                    Statements
                </span>
            </OffcanvasHeader>

            <OffcanvasBody className="d-flex flex-column p-3">

                {/* FILTERS */}
                <div className="d-flex align-items-center gap-2 mb-3 flex-wrap">

                    {/* PAYMENT TYPE SELECT */}
                    <div style={{ minWidth: "190px" }}>
                        <Select
                            options={paymentTypeOptions}
                            value={paymentType}
                            onChange={setPaymentType}
                            isSearchable={false}
                            className="small py-1"
                            classNamePrefix="settlement-select"
                            placeholder="Select payment type"
                        />
                    </div>

                    {/* DATE RANGE BUTTON */}
                    <Button
                        color="primary"
                        outline
                        size="sm"
                        className="d-flex align-items-center gap-2 py-2"
                        onClick={() =>
                            setShowDatePicker((prev) => !prev)
                        }
                    >
                        <FiCalendar />

                        <small>
                            {formatRangeDate(selectedStartDate)}
                            {" → "}
                            {formatRangeDate(selectedEndDate)}
                        </small>

                        <FiChevronDown />
                    </Button>

                </div>

                {/* DATE RANGE PICKER */}
                {showDatePicker && (
                    <div className="border rounded p-2 mb-3 bg-white">

                        <DateRangePicker
                            ranges={dateRange}
                            onChange={handleDateChange}
                            moveRangeOnFirstSelection={false}
                            rangeColors={["#0d6efd"]}
                            months={1}
                            direction="horizontal"
                            showDateDisplay={false}
                            showMonthAndYearPickers={true}
                            editableDateInputs={true}
                            maxDate={new Date()}
                        />

                        <div className="d-flex justify-content-end gap-2 mt-2">
                            <Button
                                color="secondary"
                                outline
                                size="sm"
                                onClick={() => setShowDatePicker(false)}
                            >
                                Cancel
                            </Button>

                            <Button
                                color="primary"
                                size="sm"
                                onClick={() => setShowDatePicker(false)}
                            >
                                Apply
                            </Button>
                        </div>

                    </div>
                )}

                {/* SETTLEMENT SUMMARY */}
                <div className="d-flex align-items-center justify-content-between gap-2 mb-4 flex-wrap">

                    <span className="text-st small">
                        Total Settlement Amount
                    </span>

                    <div className="d-flex align-items-center gap-2">
                        <span className="fw-semibold fs-5">
                            10,274.51
                        </span>

                        <small className="text-secondary">
                            71.00% of Sales Value
                        </small>
                    </div>

                </div>

                {/* ACCORDION */}
                <Accordion
                    open={openAccordion}
                    toggle={accordionToggle}
                    flush
                >

                    {settlementData.map((item) => (
                        <AccordionItem key={item.id}>

                            <AccordionHeader targetId={item.id}>
                                <div className="d-flex align-items-center justify-content-between w-100 pe-2 ">

                                    <span className="small">
                                        {item.title}
                                    </span>

                                    <span className="small fw-medium">
                                        {item.amount}
                                    </span>

                                </div>
                            </AccordionHeader>

                            <AccordionBody
                                accordionId={item.id}
                                className="p-0"
                            >

                                <div className="table-responsive">

                                    <Table
                                        size="sm"
                                        borderless
                                        className="mb-0 align-middle"
                                    >

                                        <thead>
                                            <tr className="border-bottom">
                                                <th className="small fw-medium">
                                                    Description
                                                </th>

                                                <th className="small fw-medium text-end">
                                                    Credits (₹)
                                                </th>

                                                <th className="small fw-medium text-end">
                                                    Debits (₹)
                                                </th>

                                                <th className="small fw-medium text-end">
                                                    Net Settlements (₹)
                                                </th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {item.details.map((detail, index) => {
                                                const tooltipId = `${item.id}-info-${index}`;

                                                return (
                                                    <tr
                                                        key={index}
                                                        className="border-bottom"
                                                    >

                                                        <td className="small text-nowrap">
                                                            {detail.description}

                                                            {detail.info && (
                                                                <>
                                                                    {" "}
                                                                    <FiInfo
                                                                        id={tooltipId}
                                                                        size={13}
                                                                        className="text-secondary"
                                                                        style={{
                                                                            cursor: "pointer",
                                                                        }}
                                                                    />

                                                                    <UncontrolledTooltip
                                                                        target={tooltipId}
                                                                        placement="top"
                                                                    >
                                                                        {detail.info}
                                                                    </UncontrolledTooltip>
                                                                </>
                                                            )}
                                                        </td>

                                                        <td className="small text-end text-nowrap">
                                                            {detail.credit}
                                                        </td>

                                                        <td className="small text-end text-nowrap">
                                                            {detail.debit}
                                                        </td>

                                                        <td className="small text-end text-nowrap">
                                                            {detail.net}
                                                        </td>

                                                    </tr>
                                                );
                                            })}
                                        </tbody>

                                    </Table>

                                </div>

                            </AccordionBody>

                        </AccordionItem>
                    ))}

                </Accordion>

                {/* FOOTER */}
                <div className="mt-auto pt-3 d-flex justify-content-end align-items-center gap-2 flex-wrap">

                    <Link
                        color="light"
                        to="/previous-payment"
                        outline
                        size="sm"
                        className="text-st"
                        onClick={handlePreviousPayments}
                    >
                        <small>View in Previous Payments</small>
                        <FiExternalLink className="ms-1" />
                    </Link>

                    <Button
                        color="primary"
                        size="sm"
                        onClick={handleDownload}
                    >
                        <small>Download Report</small>
                        <FiDownload className="ms-1" />
                    </Button>

                </div>

            </OffcanvasBody>
        </Offcanvas>
    );
};

export default SettlementSidebar;
