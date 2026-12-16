
import React from "react";
import { Card, CardBody, Row, Col } from "reactstrap";

import { Line } from "react-chartjs-2";

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Tooltip,
    Legend,
    Filler,
} from "chart.js";

import PerfectScrollbar from "react-perfect-scrollbar";

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Tooltip,
    Legend,
    Filler
);

const CancellationTrend = ({ data }) => {

    const chartData = {
        labels: data.trend.labels,

        datasets: [
            {
                label: "Delivered Units",
                data: data.trend.delivered,
                borderColor: "#0d6efd",
                backgroundColor: "rgba(13, 110, 253, 0.08)",
                tension: 0.4,
                fill: true,
                pointRadius: 3,
            },
            {
                label: "Returns",
                data: data.trend.returns,
                borderColor: "#fd7e14",
                backgroundColor: "rgba(253, 126, 20, 0.08)",
                tension: 0.4,
                fill: false,
                pointRadius: 3,
            },
            {
                label: "Refunds",
                data: data.trend.refunds,
                borderColor: "#dc3545",
                backgroundColor: "rgba(220, 53, 69, 0.08)",
                tension: 0.4,
                fill: false,
                pointRadius: 3,
            },
        ],
    };

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,

        interaction: {
            intersect: false,
            mode: "index",
        },

        plugins: {
            legend: {
                position: "top",
                align: "end",
            },

            tooltip: {
                enabled: true,
            },
        },

        scales: {
            y: {
                beginAtZero: true,
                grid: {
                    color: "rgba(0,0,0,0.06)",
                },
            },

            x: {
                grid: {
                    display: false,
                },
            },
        },
    };

    return (
        <Row className="g-3">

            <Col xs="12">
                <Card className="shadow-sm">
                    <CardBody>

                        <div className="d-flex justify-content-between align-items-center flex-wrap mb-3 gap-2">

                            <div>
                                <h6 className="fw-bold mb-1">
                                    Returns Performance Trend
                                </h6>

                                <small className="text-muted">
                                    Zozokart marketplace - Last 7 days
                                </small>
                            </div>

                            <span className="badge bg-light text-secondary">
                                Daily Overview
                            </span>

                        </div>

                        <div style={{ height: "350px", width: "100%" }}>
                            <Line
                                data={chartData}
                                options={chartOptions}
                            />
                        </div>

                    </CardBody>
                </Card>
            </Col>

            <Col md="4" sm="6" xs="12">
                <Card className="shadow-sm h-100">
                    <CardBody>
                        <small className="text-muted">
                            Total Delivered
                        </small>

                        <h4 className="fw-bold text-primary mb-0">
                            {data.current.delivered.toLocaleString("en-IN")}
                        </h4>
                    </CardBody>
                </Card>
            </Col>

            <Col md="4" sm="6" xs="12">
                <Card className="shadow-sm h-100">
                    <CardBody>
                        <small className="text-muted">
                            Total Returns
                        </small>

                        <h4 className="fw-bold text-warning mb-0">
                            {data.current.returns.toLocaleString("en-IN")}
                        </h4>
                    </CardBody>
                </Card>
            </Col>

            <Col md="4" sm="6" xs="12">
                <Card className="shadow-sm h-100">
                    <CardBody>
                        <small className="text-muted">
                            Total Refunds
                        </small>

                        <h4 className="fw-bold text-danger mb-0">
                            {data.current.refunds.toLocaleString("en-IN")}
                        </h4>
                    </CardBody>
                </Card>
            </Col>

        </Row>
    );
};

export default CancellationTrend;
