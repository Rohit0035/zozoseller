
import React, { useState, useEffect } from "react";

import {
    Container,
    Row,
    Col,
    Button,
    Input,
    Label,
    FormGroup,
    InputGroup,
    InputGroupText,
} from "reactstrap";

import Select from "react-select";
import DatePicker from "react-datepicker";
import PerfectScrollbar from "react-perfect-scrollbar";

import {
    FiCalendar,
    FiRefreshCw,
    FiFilter,
} from "react-icons/fi";

import "react-datepicker/dist/react-datepicker.css";

const OrderFilter = ({ onApply, totalOrders = 4 }) => {

    // Dropdown filters
    const [fulfilmentType, setFulfilmentType] = useState(null);
    const [cancellationType, setCancellationType] = useState(null);

    // Checkbox filters
    const [preCancellation, setPreCancellation] = useState([]);
    const [sellerCancellation, setSellerCancellation] = useState([]);
    const [specialFilters, setSpecialFilters] = useState([]);

    // Date filters
    const [orderCancellation, setOrderCancellation] = useState([null, null]);
    const [orderApproval, setOrderApproval] = useState([null, null]);

    // Select options
    const fulfilmentOptions = [
        { label: "Packed", value: "Packed" },
        { label: "Ready to Dispatch", value: "Ready to Dispatch" },
        { label: "Shipped", value: "Shipped" },
        { label: "Pickup Complete", value: "Pickup Complete" },
    ];

    const cancellationOptions = [
        { label: "Courier Return", value: "Courier Return" },
        { label: "Buyer Cancellation", value: "Buyer Cancellation" },
        { label: "Seller Cancellation", value: "Seller Cancellation" },
        { label: "Damaged Shipment", value: "Damaged Shipment" },
    ];

    // Checkbox handler
    const handleCheckbox = (value, state, setState) => {
        setState((prev) =>
            prev.includes(value)
                ? prev.filter((item) => item !== value)
                : [...prev, value]
        );
    };

    // Filter data
    const filterValues = {
        fulfilmentType: fulfilmentType?.value || "",
        preCancellation,
        cancellationType: cancellationType?.value || "",
        sellerCancellation,

        orderCancellation: {
            startDate: orderCancellation[0],
            endDate: orderCancellation[1],
        },

        orderApproval: {
            startDate: orderApproval[0],
            endDate: orderApproval[1],
        },

        specialFilters,
    };

    // Apply filters automatically
    useEffect(() => {
        onApply?.(filterValues);
    }, [
        fulfilmentType,
        preCancellation,
        cancellationType,
        sellerCancellation,
        orderCancellation,
        orderApproval,
        specialFilters,
    ]);

    // Reset all filters
    const resetFilters = () => {
        setFulfilmentType(null);
        setPreCancellation([]);
        setCancellationType(null);
        setSellerCancellation([]);
        setOrderCancellation([null, null]);
        setOrderApproval([null, null]);
        setSpecialFilters([]);
    };

    // Reusable checkbox
    const renderCheckbox = (label, value, state, setState) => (
        <FormGroup check className="mb-2">
            <Input
                type="checkbox"
                className="me-2"
                checked={state.includes(value)}
                onChange={() =>
                    handleCheckbox(value, state, setState)
                }
            />

            <Label check className="mb-0">
                {label}
            </Label>
        </FormGroup>
    );

    // Reusable date range
    const renderDateFilter = (label, dateRange, setDateRange) => {
        const [startDate, endDate] = dateRange;

        return (
            <FormGroup className="mb-3">

                <Label className="fw-semibold text-secondary mb-2">
                    {label}
                </Label>

                <InputGroup>

                    <DatePicker
                        selectsRange
                        startDate={startDate}
                        endDate={endDate}
                        onChange={(dates) => setDateRange(dates)}
                        dateFormat="dd/MM/yyyy"
                        placeholderText="On / From-To"
                        customInput={
                            <Input
                                readOnly
                                className="bg-white"
                            />
                        }
                        isClearable
                    />

                    <InputGroupText className="bg-white">
                        <FiCalendar />
                    </InputGroupText>

                </InputGroup>

            </FormGroup>
        );
    };

    return (
        < >

            <Row className="g-0">

                <Col xs="12">

                    <div className="border-end bg-white" style={{height:"400px"}}>

                        <PerfectScrollbar
                            options={{
                                suppressScrollX: true,
                                wheelPropagation: false,
                            }}
                            // className="vh-100"
                        >

                            <div className="p-3">

                                {/* FILTER HEADER */}
                                <div className="d-flex justify-content-between align-items-center border-bottom pb-3 mb-3">

                                    <div className="d-flex align-items-center gap-2 text-st fw-bold">
                                        <FiFilter />
                                        FILTER
                                    </div>

                                    <Button
                                        color="link"
                                        className="p-0 text-st text-decoration-none"
                                        onClick={resetFilters}
                                    >
                                        RESET
                                    </Button>

                                </div>

                                {/* FULFILMENT TYPE */}
                                <FormGroup className="mb-4">

                                    <Label className="fw-semibold text-secondary mb-2">
                                        FULFILMENT TYPE
                                    </Label>

                                    <Select
                                        options={fulfilmentOptions}
                                        value={fulfilmentType}
                                        onChange={setFulfilmentType}
                                        placeholder="All"
                                        isClearable
                                        isSearchable
                                    />

                                </FormGroup>

                                {/* PRE CANCELLATION STATUS */}
                                <FormGroup className="mb-4">

                                    <Label className="fw-semibold text-secondary mb-2">
                                        PRE CANCELLATION STATUS
                                    </Label>

                                    {renderCheckbox(
                                        "Packed",
                                        "Packed",
                                        preCancellation,
                                        setPreCancellation
                                    )}

                                    {renderCheckbox(
                                        "Ready to Dispatch",
                                        "Ready to Dispatch",
                                        preCancellation,
                                        setPreCancellation
                                    )}

                                </FormGroup>

                                {/* CANCELLATION TYPE */}
                                <FormGroup className="mb-4">

                                    <Label className="fw-semibold text-secondary mb-2">
                                        CANCELLATION TYPE
                                    </Label>

                                    <Select
                                        options={cancellationOptions}
                                        value={cancellationType}
                                        onChange={setCancellationType}
                                        placeholder="All"
                                        isClearable
                                        isSearchable
                                    />

                                </FormGroup>

                                {/* SELLER CANCELLATION */}
                                <FormGroup className="mb-4">

                                    <Label className="fw-semibold text-secondary mb-2">
                                        SELLER CANCELLATION
                                    </Label>

                                    {renderCheckbox(
                                        "Self",
                                        "Self",
                                        sellerCancellation,
                                        setSellerCancellation
                                    )}

                                    {renderCheckbox(
                                        "RTS Breach",
                                        "RTS Breach",
                                        sellerCancellation,
                                        setSellerCancellation
                                    )}

                                    {renderCheckbox(
                                        "Reattempt Breach",
                                        "Reattempt Breach",
                                        sellerCancellation,
                                        setSellerCancellation
                                    )}

                                </FormGroup>

                                {/* ORDER CANCELLATION */}
                                {renderDateFilter(
                                    "ORDER CANCELLATION",
                                    orderCancellation,
                                    setOrderCancellation
                                )}

                                {/* ORDER APPROVAL */}
                                {renderDateFilter(
                                    "ORDER APPROVAL",
                                    orderApproval,
                                    setOrderApproval
                                )}

                                {/* SPECIAL FILTERS */}
                                <FormGroup className="mb-4">

                                    <Label className="fw-semibold text-secondary mb-2">
                                        SPECIAL FILTERS
                                    </Label>

                                    {renderCheckbox(
                                        "Logistics Returns",
                                        "Logistics Returns",
                                        specialFilters,
                                        setSpecialFilters
                                    )}

                                </FormGroup>

                                {/* FOOTER */}
                                <div className="border-top pt-3">

                                    <div className="d-flex align-items-center justify-content-between">

                                        <span className="text-secondary">
                                            {totalOrders} Orders
                                        </span>

                                        <Button
                                            color="link"
                                            className="p-0 text-decoration-none"
                                            onClick={resetFilters}
                                        >
                                            <FiRefreshCw className="me-1" />
                                            Clear All
                                        </Button>

                                    </div>

                                </div>

                            </div>

                        </PerfectScrollbar>

                    </div>

                </Col>

            </Row>

        </>
    );
};

export default OrderFilter;
