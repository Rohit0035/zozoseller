
import React, { useState } from "react";
import Select from "react-select";
import { Button } from "reactstrap";

const NavFilter = ({
    handleDownload,
    locationOptions = [],
    onSearchChange,
    onLocationChange
}) => {
    const [search, setSearch] = useState("");
    const [selectedLocation, setSelectedLocation] = useState(null);

    const handleSearch = (value) => {
        setSearch(value);
        onSearchChange?.(value);
    };

    const handleLocation = (value) => {
        setSelectedLocation(value);
        onLocationChange?.(value?.value || "");
    };

    return (
        <div className="px-2 py-2 border-bottom d-flex align-items-center justify-content-between flex-wrap gap-2">

            {/* Left Side */}
            <Button
                className="btn btn-primary btn-sm"
                onClick={handleDownload}
            >
                Download Order List
            </Button>

            {/* Right Side */}
            <div className="d-flex align-items-center gap-2">

                <input
                    type="text"
                    className="form-control form-control-sm"
                    placeholder="Search..."
                    style={{ width: "200px" }}
                    value={search}
                    onChange={(e) => handleSearch(e.target.value)}
                />

                <div style={{ width: "200px" }}>
                    <Select
                        options={locationOptions}
                        value={selectedLocation}
                        onChange={handleLocation}
                        placeholder="Select Location"
                        isClearable
                        isSearchable
                        styles={{
                            control: (base) => ({
                                ...base,
                                minHeight: "31px",
                                height: "31px",
                                fontSize: "13px"
                            }),
                            valueContainer: (base) => ({
                                ...base,
                                padding: "0 8px"
                            }),
                            indicatorsContainer: (base) => ({
                                ...base,
                                height: "30px"
                            }),
                            menu: (base) => ({
                                ...base,
                                fontSize: "13px",
                                zIndex: 9999
                            })
                        }}
                    />
                </div>

            </div>
        </div>
    );
};

export default NavFilter;
