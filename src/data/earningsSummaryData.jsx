
export const earningsSummaryData = {
  overall: {
    label: "Overall Summary",
    grossSales: 8557,
    units: 18,
    rows: [
      {
        id: "gross",
        label: "Gross Sales",
        units: "18",
        amount: 8557,
        change: "↓ 24.0%",
        trend: "down",
        info: true
      },
      {
        id: "returns",
        label: "Returns & Cancellations",
        units: "+0",
        amount: 0,
        change: "↓ 100.0%",
        trend: "up",
        expandable: true,
        children: [
          { id: "pre-dispatch", label: "Pre Dispatch Cancellations", units: "+0", amount: 0, change: "↓ 100.0%", trend: "up", indent: 1 },
          { id: "rto", label: "Logistics Returns (RTO)", units: "+0", amount: 0, change: "↓ 100.0%", trend: "up", indent: 1 },
          { id: "rvp", label: "Customer Returns (RVP)", units: "+0", amount: 0, change: "↓ 100.0%", trend: "up", indent: 1 }
        ]
      },
      {
        id: "net-sales",
        label: "Net Sales",
        units: "18",
        amount: 3189,
        change: "↓ 57.0%",
        trend: "down",
        bold: true
      },
      {
        id: "fees",
        label: "Fees & Costs",
        amount: -14,
        change: "↓ 99.0%",
        trend: "up",
        expandable: true,
        children: [
          {
            id: "marketplace",
            label: "Marketplace Fees",
            amount: 0,
            change: "↓ 100.0%",
            trend: "up",
            expandable: true,
            indent: 1,
            children: [
              { id: "reverse-shipping", label: "Reverse Shipping Fees", amount: 0, change: "↓ 100.0%", trend: "up", indent: 2 }
            ]
          },
          {
            id: "non-order",
            label: "Non-Order Fees",
            amount: 0,
            change: "—",
            trend: "up",
            expandable: true,
            indent: 1,
            children: [
              { id: "storage", label: "Storage Fees", amount: 0, change: "—", trend: "up", indent: 2 }
            ]
          },
          {
            id: "service",
            label: "Service Fees",
            amount: -14,
            change: "↑ 102.0%",
            trend: "down",
            expandable: true,
            indent: 1,
            children: [
              { id: "ads", label: "Ads", amount: -14, change: "↑ 102.0%", trend: "down", indent: 2 }
            ]
          }
        ]
      },
      {
        id: "taxes",
        label: "Taxes",
        amount: -1553,
        change: "↑ 68.0%",
        trend: "down",
        expandable: true,
        children: [
          { id: "tcs", label: "TCS", amount: -14, change: "↓ 57.0%", trend: "up", indent: 1 },
          { id: "tds", label: "TDS", amount: -3, change: "↓ 57.0%", trend: "up", indent: 1 },
          { id: "gst", label: "GST", amount: -1537, change: "↑ 73.0%", trend: "down", indent: 1 }
        ]
      },
      {
        id: "rewards",
        label: "Rewards & SPF",
        amount: 0,
        change: "—",
        trend: "up",
        expandable: true
      },
      {
        id: "bank",
        label: "Bank Settlement",
        amount: 1622,
        change: "↑ 68.0%",
        trend: "down",
        bold: true,
        settled: true
      },
      {
        id: "credits",
        label: "Input Tax Credits",
        amount: 1553,
        change: "↑ 68.0%",
        trend: "down",
        expandable: true,
        positive: true
      },
      {
        id: "net",
        label: "Net Earnings",
        amount: 3175,
        change: "↓ 47.0%",
        trend: "down",
        bold: true
      }
    ],
    fees: {
      marketplace: 0,
      service: 14,
      ads: 14,
      shipping: 0
    }
  },

  vertical: {
    label: "Vertical",
    grossSales: 12480,
    units: 26,
    rows: [
      { id: "gross", label: "Gross Sales", units: "26", amount: 12480, change: "↑ 12.5%", trend: "up", info: true },
      {
        id: "returns",
        label: "Returns & Cancellations",
        units: "+2",
        amount: -420,
        change: "↓ 8.0%",
        trend: "up",
        expandable: true,
        children: [
          { id: "pre-dispatch", label: "Pre Dispatch Cancellations", units: "+1", amount: -180, change: "↓ 5.0%", trend: "up", indent: 1 },
          { id: "rto", label: "Logistics Returns (RTO)", units: "+1", amount: -240, change: "↓ 3.0%", trend: "up", indent: 1 }
        ]
      },
      { id: "net-sales", label: "Net Sales", units: "24", amount: 12060, change: "↑ 9.2%", trend: "up", bold: true },
      {
        id: "fees",
        label: "Fees & Costs",
        amount: -620,
        change: "↓ 4.0%",
        trend: "up",
        expandable: true,
        children: [
          { id: "marketplace", label: "Marketplace Fees", amount: -410, change: "↓ 2.0%", trend: "up", indent: 1 },
          { id: "service", label: "Service Fees", amount: -210, change: "↑ 1.0%", trend: "down", indent: 1 }
        ]
      },
      {
        id: "taxes",
        label: "Taxes",
        amount: -980,
        change: "↑ 6.0%",
        trend: "down",
        expandable: true,
        children: [
          { id: "tcs", label: "TCS", amount: -120, indent: 1 },
          { id: "tds", label: "TDS", amount: -40, indent: 1 },
          { id: "gst", label: "GST", amount: -820, indent: 1 }
        ]
      },
      { id: "bank", label: "Bank Settlement", amount: 10460, change: "↑ 10.0%", trend: "up", bold: true, settled: true },
      { id: "credits", label: "Input Tax Credits", amount: 820, change: "↑ 6.0%", trend: "up", expandable: true, positive: true },
      { id: "net", label: "Net Earnings", amount: 11280, change: "↑ 11.0%", trend: "up", bold: true }
    ],
    fees: {
      marketplace: 410,
      service: 210,
      ads: 80,
      shipping: 120
    }
  },

  brand: {
    label: "Brand",
    grossSales: 19650,
    units: 42,
    rows: [
      { id: "gross", label: "Gross Sales", units: "42", amount: 19650, change: "↑ 18.0%", trend: "up", info: true },
      {
        id: "returns",
        label: "Returns & Cancellations",
        units: "+3",
        amount: -650,
        change: "↓ 2.0%",
        trend: "up",
        expandable: true,
        children: [
          { id: "pre-dispatch", label: "Pre Dispatch Cancellations", units: "+1", amount: -150, indent: 1 },
          { id: "rvp", label: "Customer Returns (RVP)", units: "+2", amount: -500, indent: 1 }
        ]
      },
      { id: "net-sales", label: "Net Sales", units: "39", amount: 19000, change: "↑ 16.0%", trend: "up", bold: true },
      {
        id: "fees",
        label: "Fees & Costs",
        amount: -950,
        change: "↓ 3.0%",
        trend: "up",
        expandable: true,
        children: [
          { id: "marketplace", label: "Marketplace Fees", amount: -700, indent: 1 },
          { id: "service", label: "Service Fees", amount: -250, indent: 1 }
        ]
      },
      {
        id: "taxes",
        label: "Taxes",
        amount: -1450,
        change: "↑ 7.0%",
        trend: "down",
        expandable: true,
        children: [
          { id: "tcs", label: "TCS", amount: -190, indent: 1 },
          { id: "tds", label: "TDS", amount: -60, indent: 1 },
          { id: "gst", label: "GST", amount: -1200, indent: 1 }
        ]
      },
      { id: "bank", label: "Bank Settlement", amount: 16600, change: "↑ 14.0%", trend: "up", bold: true, settled: true },
      { id: "credits", label: "Input Tax Credits", amount: 1200, positive: true },
      { id: "net", label: "Net Earnings", amount: 17800, change: "↑ 15.0%", trend: "up", bold: true }
    ],
    fees: {
      marketplace: 700,
      service: 250,
      ads: 150,
      shipping: 90
    }
  },

  sku: {
    label: "SKU",
    grossSales: 4250,
    units: 9,
    rows: [
      { id: "gross", label: "Gross Sales", units: "9", amount: 4250, change: "↑ 6.0%", trend: "up", info: true },
      {
        id: "returns",
        label: "Returns & Cancellations",
        units: "+1",
        amount: -250,
        change: "↓ 1.0%",
        trend: "up",
        expandable: true,
        children: [
          { id: "rvp", label: "Customer Returns (RVP)", units: "+1", amount: -250, indent: 1 }
        ]
      },
      { id: "net-sales", label: "Net Sales", units: "8", amount: 4000, change: "↑ 5.0%", trend: "up", bold: true },
      {
        id: "fees",
        label: "Fees & Costs",
        amount: -180,
        change: "↓ 2.0%",
        trend: "up",
        expandable: true,
        children: [
          { id: "marketplace", label: "Marketplace Fees", amount: -120, indent: 1 },
          { id: "service", label: "Service Fees", amount: -60, indent: 1 }
        ]
      },
      {
        id: "taxes",
        label: "Taxes",
        amount: -320,
        change: "↑ 3.0%",
        trend: "down",
        expandable: true,
        children: [
          { id: "tcs", label: "TCS", amount: -40, indent: 1 },
          { id: "tds", label: "TDS", amount: -10, indent: 1 },
          { id: "gst", label: "GST", amount: -270, indent: 1 }
        ]
      },
      { id: "bank", label: "Bank Settlement", amount: 3500, change: "↑ 5.0%", trend: "up", bold: true, settled: true },
      { id: "credits", label: "Input Tax Credits", amount: 270, positive: true },
      { id: "net", label: "Net Earnings", amount: 3770, change: "↑ 5.0%", trend: "up", bold: true }
    ],
    fees: {
      marketplace: 120,
      service: 60,
      ads: 35,
      shipping: 25
    }
  }
};

export const formatRupees = (value = 0) => {
  const amount = Number(value) || 0;

  return `${amount < 0 ? "-₹" : "₹"}${Math.abs(amount).toLocaleString("en-IN")}`;
};
