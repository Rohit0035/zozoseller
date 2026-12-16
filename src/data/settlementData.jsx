
export const settlementData = [
    // ORDERS
    {
    id: 1,
    tab: "orders",
    sku: "ZK-MOB-001",
    status: "Settled",
    date: "2026-11-28",
    orderItemId: "OI100001",
    orderId: "OD12345678901",
    paymentType: "Prepaid",
    saleAmount: 15999,
    refundAmount: 0,
    offerAmount: 500,
    sellerShare: 14200,
    customerAddons: 0,
    marketplaceFees: 1250,
    taxes: 225,
    offerAdjustments: 0,
    settlementAmount: 14459,
    dispatchDate: "2026-11-29",
    dueDate: "2026-11-30",
    fulfillmentType: "Marketplace",
    channel: "Online"
},

    // MP FEE REBATE
    {
        id: 5,
        tab: "rebate",
        date: "2026-11-28",
        dueDate: "2026-11-30",
        orderId: "OD22345678901",
        orderItemId: "OI200001",
        sku: "ZK-MOB-001",
        product: "Samsung Galaxy M35 5G",
        transactionType: "Marketplace Fee Rebate",
        quantity: 1,
        sellingPrice: 15999,
        customerPaid: 15999,
        marketplaceFee: 0,
        shippingFee: 0,
        gst: 0,
        refund: 0,
        rebateAmount: 250,
        netAmount: 250,
        status: "Settled",
    },
    {
        id: 6,
        tab: "rebate",
        date: "2026-11-29",
        dueDate: "2026-12-01",
        orderId: "OD22345678902",
        orderItemId: "OI200002",
        sku: "ZK-SHO-002",
        product: "Men's Casual Running Shoes",
        transactionType: "Marketplace Fee Rebate",
        quantity: 1,
        sellingPrice: 2499,
        customerPaid: 2499,
        marketplaceFee: 0,
        shippingFee: 0,
        gst: 0,
        refund: 0,
        rebateAmount: 120,
        netAmount: 120,
        status: "Pending",
    },

    // SERVICES AND FINES
    {
        id: 7,
        tab: "services",
        serviceCategory: "storage",
        date: "2026-11-28",
        dueDate: "2026-11-30",
        orderId: "OD32345678901",
        orderItemId: "OI300001",
        sku: "ZK-MOB-001",
        product: "Samsung Galaxy M35 5G",
        transactionType: "Storage Fee",
        quantity: 1,
        sellingPrice: 15999,
        customerPaid: 0,
        marketplaceFee: 0,
        shippingFee: 65,
        gst: 12,
        refund: 0,
        netAmount: -77,
        status: "Deducted",
    },
    {
        id: 8,
        tab: "services",
        serviceCategory: "fines",
        date: "2026-11-29",
        dueDate: "2026-12-01",
        orderId: "OD32345678902",
        orderItemId: "OI300002",
        sku: "ZK-SHO-002",
        product: "Men's Casual Running Shoes",
        transactionType: "Late Dispatch Fine",
        quantity: 1,
        sellingPrice: 2499,
        customerPaid: 0,
        marketplaceFee: 0,
        shippingFee: 0,
        gst: 0,
        refund: 0,
        netAmount: -150,
        status: "Pending",
    },

    // PROTECTION FUND
    {
        id: 9,
        tab: "protection",
        date: "2026-11-28",
        dueDate: "2026-11-30",
        orderId: "OD42345678901",
        orderItemId: "OI400001",
        sku: "ZK-WAT-003",
        product: "Premium Analog Watch",
        transactionType: "Protection Fund Credit",
        quantity: 1,
        sellingPrice: 1899,
        customerPaid: 0,
        marketplaceFee: 0,
        shippingFee: 0,
        gst: 0,
        refund: 0,
        netAmount: 450,
        status: "Settled",
    },
    {
        id: 10,
        tab: "protection",
        date: "2026-11-29",
        dueDate: "2026-12-01",
        orderId: "OD42345678902",
        orderItemId: "OI400002",
        sku: "ZK-HOM-004",
        product: "Kitchen Storage Container Set",
        transactionType: "Protection Fund Adjustment",
        quantity: 1,
        sellingPrice: 1299,
        customerPaid: 0,
        marketplaceFee: 0,
        shippingFee: 0,
        gst: 0,
        refund: 0,
        netAmount: -100,
        status: "Pending",
    },

    // TAXATION
    {
        id: 11,
        tab: "taxation",
        date: "2026-11-28",
        dueDate: "2026-11-30",
        orderId: "OD52345678901",
        orderItemId: "OI500001",
        sku: "ZK-MOB-001",
        product: "Samsung Galaxy M35 5G",
        transactionType: "TCS",
        quantity: 1,
        sellingPrice: 15999,
        customerPaid: 15999,
        marketplaceFee: 0,
        shippingFee: 0,
        gst: 24,
        refund: 0,
        netAmount: -24,
        status: "Deducted",
    },
    {
        id: 12,
        tab: "taxation",
        date: "2026-11-29",
        dueDate: "2026-12-01",
        orderId: "OD52345678902",
        orderItemId: "OI500002",
        sku: "ZK-SHO-002",
        product: "Men's Casual Running Shoes",
        transactionType: "GST Adjustment",
        quantity: 1,
        sellingPrice: 2499,
        customerPaid: 2499,
        marketplaceFee: 0,
        shippingFee: 0,
        gst: 18,
        refund: 0,
        netAmount: -18,
        status: "Deducted",
    },
];

export const mainTabs = [
    { id: "orders", label: "Orders" },
    { id: "rebate", label: "MP Fee Rebate" },
    { id: "services", label: "Services and Fines" },
    { id: "protection", label: "Protection Fund" },
    { id: "taxation", label: "Taxation" },
];

export const serviceCategories = [
    { id: "storage", label: "Storage" },
    { id: "recall", label: "Recall" },
    { id: "ads", label: "ADS Campaigns" },
    { id: "valueAdded", label: "Value Added Services" },
    { id: "googleAds", label: "Google Ads" },
    { id: "insights", label: "Insights Subscription" },
    { id: "support", label: "Support Services" },
    { id: "review", label: "Review Accelerator" },
    { id: "fines", label: "Fines" },
];

export const filterConfig = {
    orders: [
        { value: "sku", label: "SKU ID" },
        { value: "orderId", label: "Order ID" },
        { value: "orderItemId", label: "Order Item ID" },
        { value: "product", label: "Product Name" },
        { value: "status", label: "Settlement Status" },
        { value: "transactionType", label: "Transaction Type" },
    ],
    rebate: [
        { value: "sku", label: "SKU ID" },
        { value: "orderId", label: "Order ID" },
        { value: "orderItemId", label: "Order Item ID" },
        { value: "product", label: "Product Name" },
    ],
    services: [
        { value: "sku", label: "SKU ID" },
        { value: "orderId", label: "Order ID" },
        { value: "transactionType", label: "Service / Fine Type" },
        { value: "status", label: "Status" },
    ],
    protection: [
        { value: "sku", label: "SKU ID" },
        { value: "orderId", label: "Order ID" },
        { value: "transactionType", label: "Transaction Type" },
        { value: "status", label: "Status" },
    ],
    taxation: [
        { value: "sku", label: "SKU ID" },
        { value: "orderId", label: "Order ID" },
        { value: "transactionType", label: "Tax Type" },
    ],
};

export const formatCurrency = (value) =>
    `₹${Number(value || 0).toLocaleString("en-IN", {
        maximumFractionDigits: 2,
    })}`;

export const getStatusColor = (status) => {
    switch (status) {
        case "Settled":
        case "Deducted":
            return "success";
        case "Pending":
            return "warning";
        case "Refunded":
            return "info";
        default:
            return "secondary";
    }
};
