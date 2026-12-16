// cancellationData.js

export const cancellationData = {
    currentDate: "29 Nov 26",
    previousDate: "28 Nov 26",

    current: {
        delivered: 1250,
        cancellations: 48,
        refunds: 32,
    },

    previous: {
        delivered: 1180,
        cancellations: 42,
        refunds: 28,
    },

    trend: {
        labels: [
            "23 Nov",
            "24 Nov",
            "25 Nov",
            "26 Nov",
            "27 Nov",
            "28 Nov",
            "29 Nov",
        ],

        delivered: [980, 1050, 1120, 1090, 1200, 1180, 1250],
        cancellations: [25, 30, 35, 31, 39, 42, 48],
        refunds: [15, 18, 22, 20, 25, 28, 32],
    },
};

export const getPercentage = (value, total) => {
    if (!total) return 0;
    return ((value / total) * 100).toFixed(2);
};

export const getDifference = (current, previous) => {
    return current - previous;
};