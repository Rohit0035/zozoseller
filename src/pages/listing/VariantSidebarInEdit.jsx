
import React, { useEffect, useState } from "react";
import {
    Offcanvas,
    OffcanvasBody,
    Button,
    Input,
    Badge,
    UncontrolledTooltip,
} from "reactstrap";

import {
    FiX,
    FiSearch,
    FiInfo,
    FiChevronLeft,
} from "react-icons/fi";

import DataTable from "react-data-table-component";
import PerfectScrollbar from "react-perfect-scrollbar";
import "react-perfect-scrollbar/dist/css/styles.css";

import ProImg from "../../assets/images/seller/pro-1.jpg";
import { Link } from "react-router-dom";

const parentProduct = {
    category: "Bag",
    name: "ZIPRAVEL Urban Sport Backpack Waterproof Backpack",
    fsn: "BAGHRVUSXBENBCHU",
    image: ProImg,
};

const initialVariants = [
    {
        id: 1,
        fsn: "BAGHRVU44ZDHGEHT",
        name: "ZIPRAVEL Urban Sport Backpack",
        color: "Black",
        capacity: "14",
        status: "Active",
        discovery: "Enabled",
        image: ProImg,
    },
    {
        id: 2,
        fsn: "BAGHRVUKK9JSVAUC",
        name: "ZIPRAVEL Urban Sport Backpack",
        color: "Black, Grey",
        capacity: "14",
        status: "Active",
        discovery: "Enabled",
        image: ProImg,
    },
];

const existingProducts = [
    {
        id: 101,
        name: "ZIPRAVEL Urban Sport Backpack Waterproof Backpack",
        fsn: "BAGHRVUSXBENBCHU",
        sku: "ZRBPS326006C",
        image: ProImg,
    },
    {
        id: 102,
        name: "ZIPRAVEL Premium Travel Backpack",
        fsn: "BAGHRVUSXBPREM01",
        sku: "ZRBPS326007C",
        image: ProImg,
    },
    {
        id: 103,
        name: "ZIPRAVEL Casual Laptop Backpack",
        fsn: "BAGHRVUSXBLAPTOP",
        sku: "ZRBPS326008C",
        image: ProImg,
    },
];

const customStyles = {
    table: {
        style: {
            backgroundColor: "transparent",
        },
    },
    headRow: {
        style: {
            minHeight: "42px",
            borderBottom: "1px solid #e9ecef",
            backgroundColor: "#fff",
        },
    },
    headCells: {
        style: {
            paddingLeft: "10px",
            paddingRight: "10px",
            fontSize: "12px",
            fontWeight: "600",
            color: "#6c757d",
            whiteSpace: "normal",
        },
    },
    rows: {
        style: {
            minHeight: "65px",
            borderBottom: "1px solid #edf0f2",
            backgroundColor: "#fff",
        },
    },
    cells: {
        style: {
            paddingLeft: "10px",
            paddingRight: "10px",
            fontSize: "12px",
            color: "#343a40",
        },
    },
};

const VariantSidebarInEdit = ({
    isOpen,
    toggle,
    onAddNewVariant,
}) => {
    const [currentView, setCurrentView] = useState("existing");
    const [variants, setVariants] = useState(initialVariants);
    const [searchValue, setSearchValue] = useState(parentProduct.fsn);
    const [selectedProduct, setSelectedProduct] = useState(null);

    useEffect(() => {
        if (isOpen) {
            setCurrentView("existing");
            setSearchValue(parentProduct.fsn);
            setSelectedProduct(null);
        }
    }, [isOpen]);

    const filteredProducts = existingProducts.filter((product) => {
        const search = searchValue.toLowerCase();

        return (
            product.name.toLowerCase().includes(search) ||
            product.fsn.toLowerCase().includes(search) ||
            product.sku.toLowerCase().includes(search)
        );
    });

    const handleAddExistingProduct = () => {
        if (!selectedProduct) return;

        const newVariant = {
            id: Date.now(),
            fsn: selectedProduct.fsn,
            name: selectedProduct.name,
            color: "Black",
            capacity: "14",
            status: "Active",
            discovery: "Enabled",
            image: selectedProduct.image,
        };

        setVariants((prev) => {
            const alreadyExists = prev.some(
                (item) => item.fsn === selectedProduct.fsn
            );

            return alreadyExists ? prev : [...prev, newVariant];
        });

        setCurrentView("existing");
        setSelectedProduct(null);
        setSearchValue(parentProduct.fsn);
    };

    const handleRemoveVariant = (id) => {
        setVariants((prev) =>
            prev.filter((item) => item.id !== id)
        );
    };

    const handleClose = () => {
        setCurrentView("existing");
        toggle();
    };

    // EXISTING VARIANTS DATATABLE COLUMNS
    const variantColumns = [
        {
            name: "Entity",
            selector: (row) => row.fsn,
            sortable: true,
            minWidth: "215px",
            cell: (row) => (
                <div className="d-flex align-items-center gap-2 py-2">
                    <img
                        src={row.image}
                        alt={row.name}
                        className="rounded"
                        style={{
                            width: "36px",
                            height: "42px",
                            objectFit: "contain",
                        }}
                    />

                    <div className="overflow-hidden">
                        <div className="fw-semibold text-dark text-nowrap">
                            {row.fsn}
                        </div>

                        <div
                            className="text-secondary text-truncate"
                            style={{ maxWidth: "170px" }}
                        >
                            {row.name}
                        </div>
                    </div>
                </div>
            ),
        },
        {
            name: "Color",
            selector: (row) => row.color,
            sortable: true,
            minWidth: "100px",
            wrap: true,
            cell: (row) => (
                <span className="small">{row.color}</span>
            ),
        },
        {
            name: "Bag Capacity",
            selector: (row) => row.capacity,
            sortable: true,
            minWidth: "100px",
            cell: (row) => (
                <span className="small">{row.capacity}</span>
            ),
        },
        {
            name: "Status",
            selector: (row) => row.status,
            sortable: true,
            minWidth: "85px",
            cell: (row) => (
                <Badge
                    color="success"
                    className="bg-success-subtle text-success fw-normal rounded-1"
                >
                    {row.status}
                </Badge>
            ),
        },
        {
            name: (
                <div className="d-flex align-items-center gap-1">
                    Product Discovery

                    <FiInfo
                        id="productDiscoveryInfo"
                        size={14}
                        className="text-secondary"
                        style={{ cursor: "pointer" }}
                    />

                    <UncontrolledTooltip
                        placement="top"
                        target="productDiscoveryInfo"
                        trigger="click"
                    >
                        <div className="text-start small">
                            A product's discovery is disabled when it has specific
                            QC errors. Such products are excluded from search
                            results and recommendations.
                        </div>
                    </UncontrolledTooltip>
                </div>
            ),
            selector: (row) => row.discovery,
            sortable: true,
            minWidth: "135px",
            cell: (row) => (
                <Badge
                    color="success"
                    className="bg-success-subtle text-success fw-normal rounded-1"
                >
                    {row.discovery}
                </Badge>
            ),
        },
        {
            name: "Actions",
            button: true,
            minWidth: "100px",
            cell: (row) => (
                <Button
                    color="link"
                    className="p-0 text-st text-nowrap text-decoration-none  small"
                    onClick={() => handleRemoveVariant(row.id)}
                >
                    Remove as variant
                </Button>
            ),
        },
    ];

    return (
        <Offcanvas
            isOpen={isOpen}
            toggle={handleClose}
            direction="end"
            backdrop={true}
            keyboard={true}
            scrollable={false}
            style={{
                width: "min(800px, 100vw)",
                maxWidth: "100%",
            }}
        >
            {/* HEADER */}
            <div className="d-flex align-items-center justify-content-between px-3 py-3 border-bottom">
                <div className="d-flex align-items-center gap-2">

                    {currentView === "addExisting" && (
                        <Button
                            color="link"
                            className="p-0 text-dark border-0"
                            onClick={() => setCurrentView("existing")}
                        >
                            <FiChevronLeft size={20} />
                        </Button>
                    )}

                    <h6 className="mb-0 fw-semibold">
                        {currentView === "existing"
                            ? "Manage variants"
                            : "Add existing product as variant"}
                    </h6>
                </div>

                <Button
                    color="link"
                    className="p-0 text-dark border-0"
                    onClick={handleClose}
                    aria-label="Close"
                >
                    <FiX size={21} />
                </Button>
            </div>

            <OffcanvasBody className="p-0 d-flex flex-column">

                <PerfectScrollbar
                    options={{
                        suppressScrollX: true,
                        wheelPropagation: false,
                    }}
                    className="flex-grow-1"
                >
                    <div className="p-3">

                        {/* PARENT PRODUCT */}
                        <div className="d-flex align-items-center gap-3 bg-light rounded-3 p-3 mb-4">

                            <img
                                src={parentProduct.image}
                                alt={parentProduct.name}
                                className="rounded"
                                style={{
                                    width: "56px",
                                    height: "64px",
                                    objectFit: "contain",
                                }}
                            />

                            <div className="flex-grow-1 overflow-hidden">
                                <small className="text-secondary d-block mb-1">
                                    {parentProduct.category}
                                </small>

                                <div className="small fw-medium text-dark text-truncate">
                                    {parentProduct.name}
                                </div>

                                <Link
                                    to="https://www.zozokart.com/"
                                    className="small text-secondary text-decoration-underline"
                                >
                                    {parentProduct.fsn}
                                </Link>
                            </div>
                        </div>

                        {/* VIEW 1 - EXISTING VARIANTS */}
                        {currentView === "existing" && (
                            <>
                                <h6 className="fw-semibold small mb-3">
                                    Existing variants
                                </h6>

                                <DataTable
                                    columns={variantColumns}
                                    data={variants}
                                    keyField="id"
                                    customStyles={customStyles}
                                    responsive
                                    dense
                                    highlightOnHover
                                    persistTableHead
                                    noHeader
                                    pagination={false}
                                    noDataComponent={
                                        <div className="text-center py-5 text-secondary small">
                                            No existing variants found.
                                        </div>
                                    }
                                />
                            </>
                        )}

                        {/* VIEW 2 - ADD EXISTING PRODUCT */}
                        {currentView === "addExisting" && (
                            <>
                                <label className="small mb-2">
                                    Search for the product you want to add as a variant to this product
                                </label>

                                <div className="position-relative mb-4 w-50">
                                    <Input
                                        type="text"
                                        value={searchValue}
                                        onChange={(e) => {
                                            setSearchValue(e.target.value);
                                            setSelectedProduct(null);
                                        }}
                                        placeholder="Search by Product Name, FSN or SKU"
                                        className="pe-5"
                                    />

                                    <FiSearch
                                        size={19}
                                        className="position-absolute top-50 end-0 translate-middle-y me-3 text-secondary"
                                    />
                                </div>

                                <div className="d-flex flex-column gap-2">

                                    {filteredProducts.map((product) => (
                                        <label
                                            key={product.id}
                                            className={`d-flex align-items-center gap-3 rounded-3 p-2 border ${selectedProduct?.id === product.id
                                                    ? "border-primary bg-primary-subtle"
                                                    : "border-0 bg-light"
                                                }`}
                                            style={{
                                                cursor: "pointer",
                                                maxWidth: "430px",
                                            }}
                                        >
                                            <Input
                                                type="radio"
                                                name="existingVariant"
                                                checked={
                                                    selectedProduct?.id === product.id
                                                }
                                                onChange={() =>
                                                    setSelectedProduct(product)
                                                }
                                                className="flex-shrink-0 m-0"
                                                style={{
                                                    width: "16px",
                                                    height: "16px",
                                                }}
                                            />

                                            <img
                                                src={product.image}
                                                alt={product.name}
                                                className="rounded"
                                                style={{
                                                    width: "76px",
                                                    height: "76px",
                                                    objectFit: "contain",
                                                }}
                                            />

                                            <div className="overflow-hidden">
                                                <div className="small fw-medium text-dark text-truncate">
                                                    {product.name}
                                                </div>

                                                <div className="small text-secondary mt-1">
                                                    FSN - {product.fsn}
                                                </div>

                                                <div className="small text-secondary">
                                                    SKU - {product.sku}
                                                </div>
                                            </div>
                                        </label>
                                    ))}

                                    {filteredProducts.length === 0 && (
                                        <div className="text-center py-5">
                                            <FiSearch
                                                size={30}
                                                className="text-secondary mb-2"
                                            />

                                            <p className="small text-secondary mb-0">
                                                No products found.
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </>
                        )}
                    </div>
                </PerfectScrollbar>

                {/* FOOTER */}
                <div className="border-top p-3 d-flex justify-content-end align-items-center gap-2 bg-white">

                    {currentView === "existing" ? (
                        <>
                            <Button
                                color="light"
                                className="border text-st fw-semibold"
                                onClick={() => {
                                    setCurrentView("addExisting");
                                    setSearchValue(parentProduct.fsn);
                                    setSelectedProduct(null);
                                }}
                            >
                                Add existing product as variant
                            </Button>

                            <Link
                                color="primary"
                                className="fw-semibold text-decoration-none btn btn-primary btn-sm"
                                to="/add-single-listing"
                            // onClick={() => {
                            //     if (onAddNewVariant) {
                            //         onAddNewVariant(parentProduct);
                            //     }
                            // }}
                            >
                                Add a new variant
                            </Link>
                        </>
                    ) : (
                        <Button
                            color="primary"
                            className="fw-semibold"
                            disabled={!selectedProduct}
                            onClick={handleAddExistingProduct}
                        >
                            Add as variant
                        </Button>
                    )}
                </div>
            </OffcanvasBody>
        </Offcanvas>
    );
};

export default VariantSidebarInEdit;
