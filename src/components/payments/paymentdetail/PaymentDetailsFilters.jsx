
import React from "react";
import { Button, Input } from "reactstrap";
import Select from "react-select";

const PaymentDetailsFilters = ({
    filterConfig,
    filterField,
    setFilterField,
    filterValue,
    setFilterValue,
    onApply,
    onReset,
}) => {
    const selectedFilter = filterConfig.find(
        (item) => item.value === filterField
    );

    return (
        <div className="d-flex flex-wrap align-items-end gap-2 mb-3">

            <div style={{ minWidth: "190px" }}>
                <small className="text-muted d-block mb-1">Filter By</small>

                <Select
                    options={filterConfig.map((item) => ({
                        label: item.label,
                        value: item.value,
                    }))}
                    value={
                        selectedFilter
                            ? {
                                label: selectedFilter.label,
                                value: selectedFilter.value,
                            }
                            : null
                    }
                    onChange={(option) => {
                        setFilterField(option?.value || "");
                        setFilterValue("");
                    }}
                    placeholder="Select filter"
                    isClearable
                />
            </div>

            {selectedFilter && (
                <div style={{ minWidth: "190px" }}>
                    <small className="text-muted d-block mb-1">
                        {selectedFilter.label}
                    </small>

                    <Select
                        options={selectedFilter.options}
                        value={
                            selectedFilter.options.find(
                                (option) => option.value === filterValue
                            ) || null
                        }
                        onChange={(option) =>
                            setFilterValue(option?.value || "")
                        }
                        placeholder={`Select ${selectedFilter.label}`}
                        isClearable
                    />
                </div>
            )}

            <Button color="primary" onClick={onApply}>
                Apply
            </Button>

            <Button color="light" className="border" onClick={onReset}>
                Reset
            </Button>
        </div>
    );
};

export default PaymentDetailsFilters;
