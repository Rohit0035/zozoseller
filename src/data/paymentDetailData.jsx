
export const paymentDetailData = [
     {
        id: 1,
        orderId: "OD20261208001",
        orderItemId: "ITEM10001",
        product: "Wireless Bluetooth Headphones",
        sku: "WH-BLK-001",
        paymentDate: "2026-12-10",
        expectedDate: "2026-12-12",
        paymentType: "Postpaid",
        paymentStatus: "Upcoming",
        transactionType: "Order Payment",
        grossAmount: 2499,
        deductions: 249,
        tax: 45,
        netAmount: 2205,
        status: "Scheduled",
        category: "orders",
        serviceCategory: "",
    },

    // MP Fee Rebate
    {
        id: 6,
        orderId: "OD20261128001",
        orderItemId: "ITEM10001",
        product: "Wireless Bluetooth Headphones",
        sku: "WH-BLK-001",
        paymentDate: "2026-12-08",
        expectedDate: "2026-12-08",
        paymentType: "Postpaid",
        paymentStatus: "Previous",
        transactionType: "Commission Rebate",
        grossAmount: 120,
        deductions: 0,
        tax: 0,
        netAmount: 120,
        status: "Paid",
        category: "rebate",
        serviceCategory: "",
    },

    // Services
    {
        id: 7,
        orderId: "OD20261128002",
        orderItemId: "ITEM10002",
        product: "Men's Casual Shirt",
        sku: "SH-MEN-002",
        paymentDate: "2026-12-10",
        expectedDate: "2026-12-12",
        paymentType: "Postpaid",
        paymentStatus: "Upcoming",
        transactionType: "Storage Service Fee",
        grossAmount: 77,
        deductions: 0,
        tax: 0,
        netAmount: -77,
        status: "Scheduled",
        category: "services",
        serviceCategory: "storage",
    },
    {
        id: 8,
        orderId: "OD20261128003",
        orderItemId: "ITEM10003",
        product: "Kitchen Storage Container",
        sku: "KT-CON-003",
        paymentDate: "2026-12-08",
        expectedDate: "2026-12-08",
        paymentType: "Prepaid",
        paymentStatus: "Previous",
        transactionType: "Late Dispatch Fine",
        grossAmount: 150,
        deductions: 150,
        tax: 0,
        netAmount: -150,
        status: "Deducted",
        category: "services",
        serviceCategory: "fines",
    },

    // Protection Fund
    {
        id: 9,
        orderId: "OD20261128004",
        orderItemId: "ITEM10004",
        product: "Cotton Bedsheet",
        sku: "HB-BED-004",
        paymentDate: "2026-12-09",
        expectedDate: "2026-12-09",
        paymentType: "Prepaid",
        paymentStatus: "Previous",
        transactionType: "Protection Fund",
        grossAmount: 50,
        deductions: 0,
        tax: 0,
        netAmount: -50,
        status: "Deducted",
        category: "protection",
        serviceCategory: "",
    },

    // Taxation
    {
        id: 10,
        orderId: "OD20261128005",
        orderItemId: "ITEM10005",
        product: "Smart LED Bulb",
        sku: "EL-LED-005",
        paymentDate: "2026-12-12",
        expectedDate: "2026-12-14",
        paymentType: "Postpaid",
        paymentStatus: "Upcoming",
        transactionType: "TDS / TCS",
        grossAmount: 35,
        deductions: 35,
        tax: 35,
        netAmount: -35,
        status: "Scheduled",
        category: "taxation",
        serviceCategory: "",
    },
];

export const paymentMainTabs = [
    { id: "orders", label: "Orders" },
    { id: "rebate", label: "MP Fee Rebate" },
    { id: "services", label: "Services and Fines" },
    { id: "protection", label: "Protection Fund" },
    { id: "taxation", label: "Taxation" },
];

export const paymentServiceTabs = [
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

export const paymentFilterConfig = [
    {
        label: "Payment Status",
        value: "status",
        options: [
            { label: "Scheduled", value: "Scheduled" },
            { label: "Processing", value: "Processing" },
            { label: "Paid", value: "Paid" },
            { label: "Deducted", value: "Deducted" },
        ],
    },
    {
        label: "Payment Type",
        value: "paymentType",
        options: [
            { label: "Postpaid", value: "Postpaid" },
            { label: "Prepaid", value: "Prepaid" },
        ],
    },
];

export const formatPaymentCurrency = (amount = 0) =>
    new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
    }).format(amount);

export const getPaymentStatusColor = (status) => {
    const colors = {
        Paid: "success",
        Scheduled: "info",
        Processing: "warning",
        Deducted: "danger",
    };

    return colors[status] || "secondary";
};
