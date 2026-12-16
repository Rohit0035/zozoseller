import React, { useMemo, useState } from "react";
import { Doughnut } from "react-chartjs-2";
import { Button, ButtonGroup } from "reactstrap";
import {
    Chart as ChartJS, ArcElement, Tooltip, Legend
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const FeesCostsBreakdown = ({ fees = {} }) => {
    const [active, setActive] = useState("service");
    const marketplaceTotal = Number(fees.marketplace || 0) + Number(fees.shipping || 0);
    const serviceTotal = Number(fees.service || 0);
    const values = active === "service"
        ? [{ label: "Ads", value: Number(fees.ads || serviceTotal) }, { label: "Other Service Fees", value: Math.max(serviceTotal - Number(fees.ads || serviceTotal), 0) }]
        : [{ label: "Marketplace Fees", value: Number(fees.marketplace || 0) }, { label: "Shipping Fees", value: Number(fees.shipping || 0) }];

    const total = values.reduce((sum, item) => sum + item.value, 0);
    const chartData = useMemo(() => ({
        labels: values.map((v) => v.label),
        datasets: [{
            data: values.map((v) => v.value),
            backgroundColor: ["#fff7d9", "#dce6ff"],
            borderWidth: 0,
            hoverOffset: 4
        }]
    }), [active, fees]);

    return (
        <div className="border rounded-2 bg-white p-3 h-100">
            <div className="text-center fw-semibold mb-2"><small>Fees &amp; Costs Breakdown</small></div>
            <div className="d-flex justify-content-center mb-3">
                <ButtonGroup size="sm">
                    <Button color={active === "marketplace" ? "primary" : "secondary"} outline={active !== "marketplace"} onClick={() => setActive("marketplace")}>Marketplace Fees</Button>
                    <Button color={active === "service" ? "primary" : "secondary"} outline={active !== "service"} onClick={() => setActive("service")}>Service Fees</Button>
                </ButtonGroup>
            </div>
            <div className="row g-0 align-items-center">
                <div className="col-8 border-end pe-3">
                    <div className="text-center rounded-2 py-2 mb-3" style={{ background: "#fafafa" }}>
                        <small className="d-block text-secondary">{active === "service" ? "Service Fees" : "Marketplace Fees"}</small>
                        <strong><small>₹{total.toLocaleString("en-IN")}</small></strong>
                    </div>
                    <div style={{ height: 190, maxWidth: 300, margin: "0 auto" }}>
                        <Doughnut
                            data={chartData}
                            options={{
                                responsive: true,
                                maintainAspectRatio: false,
                                cutout: "58%",
                                plugins: { legend: { display: false }, tooltip: { callbacks: { label: (ctx) => `${ctx.label}: ₹${Number(ctx.raw).toLocaleString("en-IN")}` } } }
                            }}
                        />
                    </div>
                </div>
                <div className="col-4 ps-3">
                    {values.map((item, index) => (
                        <div className="d-flex align-items-start gap-2 mb-2" key={item.label}>
                            <span className="rounded-1 mt-1" style={{ width: 12, height: 12, flex: "0 0 12px", background: index === 0 ? "#fff2c6" : "#dce6ff" }}></span>
                            <div>
                                <small className="d-block">{item.label}</small>
                                <small className="text-secondary">{total ? Math.round(item.value / total * 100) : 0}% &nbsp; ₹{item.value.toLocaleString("en-IN")}</small>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default FeesCostsBreakdown;
