
import React, { useMemo, useState } from "react";
import {
    Row,
    Col,
    Button,
    Breadcrumb,
    BreadcrumbItem,
    Card,
    CardBody
} from "reactstrap";

import OrderFilter from "../../components/activeorder/OrderFilter";
import OrderProductList from "../../components/cancelorder/OrderProductList";
import Select from "react-select";

// Location Options
const locationOptions = [
    { value: "Jalabhpur", label: "Jalabhpur" },
    { value: "Naharlagun", label: "Naharlagun" },
    { value: "Surat", label: "Surat" },
    { value: "AGARTALA", label: "Agartala" }
];

// Demo Orders
const demoOrders = [
    {
        id: 1,
        product: "ZIPRAVEL Unisex Black & Yellow Printed Sports Duffel Bag with Strap Gym Duffel Bag Black, Yellow ZRGBS326002B",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=150",
        cancelledOn: "Nov 24, 2026",
        type: "Cancelled by market place (Order Validated With Customer)",
        itemId: "4391822856312100",
        fsn: "BFBH3236H7Q0P",
        sku: "ZRGBS326002B",
        quantity: 1,
        total: 392,
        buyer: "Subhash Bane",
        location: "Jalabhpur",
        fulfilment: "Packed",
        preCancellation: "Ready to Dispatch",
        cancellationType: "Courier Return",
        sellerCancellation: "Self",
        orderCancellation: "Cancelled",
    },
    {
        id: 2,
        product: "ZIPRAVEL Urban Tech Backpack Waterproof Backpack 14 Black",
        image: "https://images.unsplash.com/photo-1622560480654-d96214fdc887?w=150",
        cancelledOn: "Nov 23, 2026",
        type: "Cancelled by market place (Damaged Shipment Old)",
        itemId: "4391411727821200",
        fsn: "BAOHRVTHFNQ8QSP",
        sku: "ZRGBS326005A",
        quantity: 1,
        total: 803,
        buyer: "Prashant Patel",
        location: "Naharlagun",
        fulfilment: "Packed",
        preCancellation: "Ready to Dispatch",
        cancellationType: "Courier Return",
        sellerCancellation: "RTS Breach",
        orderCancellation: "Cancelled",
    },
    {
        id: 3,
        product: "ZIPRAVEL Flex Pro Duffle Bag Gym Duffel Bag Black ZRGBS326004C",
        image: "https://images.unsplash.com/photo-1547949003-9792a18a2601?w=150",
        cancelledOn: "Nov 16, 2026",
        type: "Cancelled by marketplace (Buyer Self Cancellation)",
        itemId: "339165004334334100",
        fsn: "DBFHBROEBDRFZ2Z",
        sku: "ZRGBS326004C",
        quantity: 1,
        total: 227,
        buyer: "Fidvapkart Customer",
        location: "Surat",
        fulfilment: "Packed",
        preCancellation: "Packed",
        cancellationType: "Buyer Cancellation",
        sellerCancellation: "Self",
        orderCancellation: "Cancelled",
    },
    {
        id: 4,
        product: "ZIPRAVEL Urban Sport Backpack Waterproof Backpack 14 Black",
        image: "https://images.unsplash.com/photo-1581605405669-fcdf81165afa?w=150",
        cancelledOn: "Nov 16, 2026",
        type: "Cancelled by buyer (Different Size Color)",
        itemId: "33916505516135100",
        fsn: "BAOHRVTHQ4ZDHGHT",
        sku: "ZRGBS326006A",
        quantity: 1,
        total: 819,
        buyer: "Nabhania Chakraborty",
        location: "AGARTALA",
        fulfilment: "Packed",
        preCancellation: "Ready to Dispatch",
        cancellationType: "Buyer Cancellation",
        sellerCancellation: "Self",
        orderCancellation: "Cancelled",
    },
];

const CancelledOrders = () => {

    // States
    const [filters, setFilters] = useState({
        fulfilment: null,
        preCancellation: [],
        sellerCancellation: [],
        cancellationType: null,
        orderCancellation: "",
        orderApproval: "",
        logisticsReturns: false,
    });

    const [search, setSearch] = useState("");
    const [selectedLocation, setSelectedLocation] = useState(null);

    // Reset Filters
    const handleReset = () => {
        setFilters({
            fulfilment: null,
            preCancellation: [],
            sellerCancellation: [],
            cancellationType: null,
            orderCancellation: "",
            orderApproval: "",
            logisticsReturns: false,
        });

        setSearch("");
        setSelectedLocation(null);
    };

    // Filter Orders
    const filteredOrders = useMemo(() => {
        return demoOrders.filter((order) => {

            // Fulfilment Filter
            if (
                filters.fulfilment &&
                order.fulfilment !== filters.fulfilment.value
            ) {
                return false;
            }

            // Pre Cancellation Filter
            if (
                filters.preCancellation.length &&
                !filters.preCancellation.includes(order.preCancellation)
            ) {
                return false;
            }

            // Seller Cancellation Filter
            if (
                filters.sellerCancellation.length &&
                !filters.sellerCancellation.includes(order.sellerCancellation)
            ) {
                return false;
            }

            // Cancellation Type Filter
            if (
                filters.cancellationType &&
                order.cancellationType !== filters.cancellationType.value
            ) {
                return false;
            }

            // Location Filter
            if (
                selectedLocation &&
                order.location !== selectedLocation.value
            ) {
                return false;
            }

            // Search Filter
            if (search.trim()) {
                const searchText = search.toLowerCase().trim();

                const searchableData = [
                    order.product,
                    order.itemId,
                    order.fsn,
                    order.sku,
                    order.buyer,
                    order.location,
                    order.cancellationType,
                    order.type
                ]
                    .join(" ")
                    .toLowerCase();

                if (!searchableData.includes(searchText)) {
                    return false;
                }
            }

            return true;
        });
    }, [filters, search, selectedLocation]);

    // Download CSV
    const handleDownload = () => {
        const headers = [
            "Product",
            "Order ID",
            "Buyer",
            "SKU",
            "Amount",
            "Cancellation Date",
            "Location",
            "Cancellation Type"
        ];

        const rows = filteredOrders.map((order) => [
            order.product,
            order.itemId,
            order.buyer,
            order.sku,
            order.total,
            order.cancelledOn,
            order.location,
            order.cancellationType
        ]);

        const csv = [headers, ...rows]
            .map((row) =>
                row
                    .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
                    .join(",")
            )
            .join("\n");

        const blob = new Blob(
            [csv],
            { type: "text/csv;charset=utf-8;" }
        );

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = "cancelled-orders.csv";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        URL.revokeObjectURL(url);
    };



    return (
        <>
            <div>

                {/* Header */}
                <Row className="align-items-center">

                    <Col md="6">
                        <Breadcrumb className="my-2">
                            <BreadcrumbItem>
                                <h5 className="mb-0">Cancellations</h5>
                            </BreadcrumbItem>

                            <BreadcrumbItem active>
                                Orders
                            </BreadcrumbItem>
                        </Breadcrumb>
                    </Col>

                    {/* Search & Location */}
                    <Col md="6">
                        <Row className="g-2">

                            <Col xs="6">
                                <input
                                    type="text"
                                    className="form-control form-control-sm"
                                    placeholder="Search orders..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                />
                            </Col>

                            <Col xs="6">
                                <Select
                                    options={locationOptions}
                                    value={selectedLocation}
                                    onChange={setSelectedLocation}
                                    placeholder="Select Location"
                                    isSearchable
                                    isClearable
                                    styles={{
                                        control: (base) => ({
                                            ...base,
                                            minHeight: "31px",
                                            height: "31px",
                                            fontSize: "13px"
                                        }),
                                        valueContainer: (base) => ({
                                            ...base,
                                            padding: "0 6px"
                                        }),
                                        indicatorsContainer: (base) => ({
                                            ...base,
                                            height: "31px"
                                        }),
                                        menu: (base) => ({
                                            ...base,
                                            zIndex: 9999
                                        })
                                    }}
                                />
                            </Col>

                        </Row>
                    </Col>

                </Row>

                {/* Main Content */}
                <Row>

                    {/* Sidebar Filters */}
                    <Col
                        sm="12"
                        md="3"
                        lg="3"
                        className="border-end bg-light"
                    >
                        <Card className="border-0 mt-3">
                            <CardBody>
                                <OrderFilter
                                    filters={filters}
                                    setFilters={setFilters}
                                    onReset={handleReset}
                                />
                            </CardBody>
                        </Card>
                    </Col>

                    {/* Orders List */}
                    <Col
                        sm="12"
                        md="9"
                        lg="9"
                        className="bg-light"
                    >
                        <Card className="border-0 mt-3">
                            <CardBody>

                                {/* Download */}
                                <div className="px-2 py-2 border-bottom d-flex justify-content-between align-items-center">

                                    <div className="small text-secondary">
                                        {filteredOrders.length} cancelled orders
                                    </div>

                                    <Button
                                        color="warning"
                                        size="sm"
                                        className="text-white"
                                        onClick={handleDownload}
                                    >
                                        Download Order List
                                    </Button>

                                </div>

                                {/* Orders */}
                                <OrderProductList
                                    orders={filteredOrders}
                                />

                            </CardBody>
                        </Card>
                    </Col>

                </Row>

            </div>
        </>
    );
};

export default CancelledOrders;
