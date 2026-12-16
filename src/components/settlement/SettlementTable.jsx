
import React, { useState } from "react";
import {
    Button,
    Alert,
    Dropdown,
    DropdownToggle,
    DropdownMenu,
    DropdownItem,
} from "reactstrap";

import { FaInfoCircle } from "react-icons/fa";
import { FiSettings } from "react-icons/fi";
import DataTable from "react-data-table-component";

import {
    mainTabs,
    formatCurrency,
} from "../../data/settlementData";
import SettlementDetailsSidebar from "../payments/SettlementDetailsSidebar";

const SettlementTable = ({
    columns,
    data,
    activeTab,
    showNotice,
    setShowNotice,
}) => {
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [visibleColumns, setVisibleColumns] = useState(
        columns.map((column) => column.id)
    );

    const totalAmount = data.reduce(
        (sum, item) => sum + Number(item.netAmount || 0),
        0
    );

    const toggleColumn = (columnId) => {
        setVisibleColumns((prev) =>
            prev.includes(columnId)
                ? prev.filter((id) => id !== columnId)
                : [...prev, columnId]
        );
    };

    const filteredColumns = columns.filter((column) =>
        visibleColumns.includes(column.id)
    );


    const [settlementOpen, setSettlementOpen] = useState(false);

    const settlementData = {
        productName: "ZIPRAVEL Urban Pro Cylinder Duffle Bag",
        image: "/product.png",
        skuId: "ZRGB3283004A",
        orderItemId: "439238902710305100",
        orderId: "OD439238902710305100",
    };

    const [selectedSettlement, setSelectedSettlement] = useState(null);


    const handleRowClick = (row) => {
        setSelectedSettlement(row);
        setSettlementOpen(true);
    };
    return (
        <>
            {showNotice && (
                <Alert
                    color="info"
                    className="d-flex align-items-center justify-content-between mb-3"
                >
                    <div className="d-flex align-items-center gap-2">
                        <FaInfoCircle />
                        <small>
                            This page shows all dispatched orders. The
                            correct settlement values will reflect within
                            2 days of dispatch for any order.
                        </small>
                    </div>

                    <Button close onClick={() => setShowNotice(false)} />
                </Alert>
            )}

            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
                <div>
                    <h6 className="mb-1">
                        {mainTabs.find(
                            (tab) => tab.id === activeTab
                        )?.label} Settlement Details
                    </h6>

                    <small className="text-muted">
                        Showing {data.length} records
                    </small>
                </div>

                <div className="d-flex align-items-center gap-3">
                    <div className="text-end">
                        <span className="small text-muted d-block">
                            Total Settlement
                        </span>

                        <strong className={
                            totalAmount < 0
                                ? "text-danger"
                                : "text-success"
                        }>
                            {formatCurrency(totalAmount)}
                        </strong>
                    </div>

                    <Dropdown
                        isOpen={dropdownOpen}
                        toggle={() => setDropdownOpen(!dropdownOpen)}
                    >
                        <DropdownToggle color="dark" outline small className="bg-light text-dark">
                            <FiSettings className="me-2" />
                            Customize Columns
                        </DropdownToggle>

                        <DropdownMenu end className="p-2">
                            <DropdownItem header>
                                Show / Hide Columns
                            </DropdownItem>

                            {columns.map((column) => (
                                <DropdownItem
                                    key={column.id}
                                    toggle={false}
                                    onClick={() => toggleColumn(column.id)}
                                    className="d-flex align-items-center gap-2"
                                >
                                    <input
                                        type="checkbox"
                                        checked={visibleColumns.includes(column.id)}
                                        readOnly
                                    />
                                    {column.name}
                                </DropdownItem>
                            ))}

                            <DropdownItem divider />

                            <DropdownItem
                                onClick={() =>
                                    setVisibleColumns(
                                        columns.map((column) => column.id)
                                    )
                                }
                            >
                                Reset Columns
                            </DropdownItem>
                        </DropdownMenu>
                    </Dropdown>
                </div>
            </div>

            <DataTable
                columns={filteredColumns}
                data={data}
                pagination
                paginationPerPage={10}
                paginationRowsPerPageOptions={[10, 25, 50, 100]}
                responsive
                highlightOnHover
                pointerOnHover
                striped
                persistTableHead
                onRowClicked={handleRowClick}
                noDataComponent={
                    <div className="text-center py-5">
                        <h6 className="text-muted mb-2">
                            No results found
                        </h6>

                        <p className="text-muted small mb-0">
                            No settlement records found for the selected
                            date range or filters.
                        </p>
                    </div>
                }
            />

            {/*SettlementDetailsSidebar   */}
            <SettlementDetailsSidebar
                isOpen={settlementOpen}
                toggle={() => setSettlementOpen(false)}
                data={settlementData}

            />
        </>
    );
};

export default SettlementTable;
