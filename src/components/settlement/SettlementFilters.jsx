
import React from "react";
import {
    Button,
    Row,
    Col,
    Input,
    Badge,
} from "reactstrap";

import Select from "react-select";
import {
    FaFilter,
    FaTimes,
} from "react-icons/fa";

import { filterConfig } from "../../data/settlementData";

const SettlementFilters = ({
    activeTab,
    filterOpen,
    setFilterOpen,
    filterField,
    setFilterField,
    filterValue,
    setFilterValue,
    appliedFilter,
    onApply,
    onReset,
}) => {
    const currentFilterOptions = filterConfig[activeTab] || [];

    const appliedFilterLabel = currentFilterOptions.find(
        (item) => item.value === appliedFilter?.field
    )?.label;

    return (
        <div className="bg-light p-3 rounded mb-3">
            <Button
                color="light"
                size="sm"
                className="border"
                onClick={() => setFilterOpen((prev) => !prev)}
            >
                <FaFilter className="me-2" />
                Filter
                <span className="ms-2">
                    {filterOpen ? "▴" : "▾"}
                </span>
            </Button>

            {filterOpen && (
                <Row className="align-items-end g-2 mt-1">
                    <Col xs="12" sm="4" md="3" lg="2">
                        <label className="form-label small mb-1">
                            Filter By
                        </label>

                        <Select
                            options={currentFilterOptions}
                            value={filterField}
                            onChange={(selected) => {
                                setFilterField(selected);
                                setFilterValue("");
                            }}
                            placeholder="Select filter"
                            isClearable
                            menuPortalTarget={document.body}
                            styles={{
                                menuPortal: (base) => ({
                                    ...base,
                                    zIndex: 9999,
                                }),
                            }}
                        />
                    </Col>

                    <Col xs="12" sm="4" md="3" lg="2">
                        <label className="form-label small mb-1">
                            {filterField?.label || "Filter Value"}
                        </label>

                        <Input
                            value={filterValue}
                            onChange={(e) => setFilterValue(e.target.value)}
                            placeholder={
                                filterField
                                    ? `Enter ${filterField.label}`
                                    : "Select filter first"
                            }
                            disabled={!filterField}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") onApply();
                            }}
                        />
                    </Col>

                    <Col xs="auto">
                        <Button
                            color="primary"
                            size="sm"
                            disabled={!filterField || !filterValue.trim()}
                            onClick={onApply}
                        >
                            Apply
                        </Button>
                    </Col>

                    <Col xs="auto">
                        <Button
                            color="light"
                            size="sm"
                            className="border"
                            onClick={onReset}
                        >
                            Reset
                        </Button>
                    </Col>
                </Row>
            )}

            {appliedFilter && (
                <div className="d-flex align-items-center gap-2 mt-3">
                    <Badge color="primary">
                        {appliedFilterLabel}: {appliedFilter.value}
                    </Badge>

                    <Button
                        color="link"
                        size="sm"
                        className="p-0 text-danger"
                        onClick={onReset}
                    >
                        <FaTimes className="me-1" />
                        Clear Filter
                    </Button>
                </div>
            )}
        </div>
    );
};

export default SettlementFilters;
