
export const reasonWiseData = {
    totalReturns: 100,
    totalRefunds: 65,

    reasons: [
        { id: 1, name: "SIZE FIT ISSUES", returns: 30, refunds: 20 },
        { id: 2, name: "PRODUCT QUALITY", returns: 22, refunds: 15 },
        { id: 3, name: "WRONG PRODUCT", returns: 15, refunds: 10 },
        { id: 4, name: "DAMAGED PRODUCT", returns: 12, refunds: 8 },
        { id: 5, name: "PRODUCT NOT AS DESCRIBED", returns: 9, refunds: 5 },
        { id: 6, name: "DELIVERY ISSUES", returns: 5, refunds: 3 },
        { id: 7, name: "MISSING ACCESSORIES", returns: 4, refunds: 2 },
        { id: 8, name: "OTHER REASONS", returns: 3, refunds: 2 },
    ],

    subReasons: {
        "SIZE FIT ISSUES": [
            { id: 1, name: "Size too small", returns: 12, refunds: 8 },
            { id: 2, name: "Size too large", returns: 8, refunds: 5 },
            { id: 3, name: "Poor fitting", returns: 5, refunds: 4 },
            { id: 4, name: "Incorrect size chart", returns: 3, refunds: 2 },
            { id: 5, name: "Uncomfortable fit", returns: 2, refunds: 1 },
            { id: 6, name: "Size mismatch", returns: 1, refunds: 0 },
            { id: 7, name: "Other fit issues", returns: 1, refunds: 0 },
        ],

        "PRODUCT QUALITY": [
            { id: 1, name: "Poor quality", returns: 10, refunds: 7 },
            { id: 2, name: "Material issue", returns: 7, refunds: 5 },
            { id: 3, name: "Product defective", returns: 5, refunds: 3 },
        ],

        "WRONG PRODUCT": [
            { id: 1, name: "Wrong item received", returns: 8, refunds: 5 },
            { id: 2, name: "Wrong colour received", returns: 4, refunds: 3 },
            { id: 3, name: "Wrong variant received", returns: 3, refunds: 2 },
        ],
    },
};
