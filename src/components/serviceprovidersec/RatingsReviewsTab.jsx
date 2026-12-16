
import React from "react";
import {
    Row,
    Col,
    Card,
    CardBody,
    Badge,
} from "reactstrap";

const RatingsReviewsTab = () => {
    const reviews = [
        {
            name: "Rahul Sharma",
            rating: 5,
            date: "10 Dec 2026",
            title: "Excellent Service",
            comment:
                "Very professional team. They helped us improve our account performance and product listings.",
        },
        {
            name: "Amit Verma",
            rating: 5,
            date: "05 Dec 2026",
            title: "Great Experience",
            comment:
                "Good communication and excellent account management support. Highly recommended.",
        },
        {
            name: "Priya Singh",
            rating: 4,
            date: "28 Nov 2026",
            title: "Good Support",
            comment:
                "The team is helpful and responsive. Overall a good experience.",
        },
    ];

    return (
        <div>
            <h6 className="fw-semibold mb-3">
                Ratings & Reviews
            </h6>

            <Row className="g-3 mb-4">
                <Col xs="12" md="4">
                    <Card className="shadow-sm h-100">
                        <CardBody className="text-center">
                            <h2 className="fw-bold mb-1">5.0</h2>
                            <div className="text-warning fs-5">
                                ★★★★★
                            </div>
                            <small className="text-secondary">
                                Based on 2118 reviews
                            </small>
                        </CardBody>
                    </Card>
                </Col>

                <Col xs="12" md="8">
                    <Card className="shadow-sm h-100">
                        <CardBody>
                            {[5, 4, 3, 2, 1].map((rating) => (
                                <div
                                    key={rating}
                                    className="d-flex align-items-center gap-2 mb-2"
                                >
                                    <small className="text-secondary">
                                        {rating} ★
                                    </small>

                                    <div className="progress flex-grow-1" style={{ height: "8px" }}>
                                        <div
                                            className="progress-bar st-bg"
                                            style={{
                                                width: rating === 5 ? "90%" : rating === 4 ? "8%" : "2%",
                                            }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </CardBody>
                    </Card>
                </Col>
            </Row>

            <h6 className="fw-semibold mb-3">
                Customer Reviews
            </h6>

            <div className="d-flex flex-column gap-3">
                {reviews.map((review, index) => (
                    <Card key={index} className="shadow-sm">
                        <CardBody>
                            <div className="d-flex flex-wrap justify-content-between gap-2">
                                <div>
                                    <h6 className="fw-semibold mb-1">
                                        {review.name}
                                    </h6>

                                    <div className="text-warning small">
                                        {"★".repeat(review.rating)}
                                        <span className="text-secondary">
                                            {"☆".repeat(5 - review.rating)}
                                        </span>
                                    </div>
                                </div>

                                <small className="text-secondary">
                                    {review.date}
                                </small>
                            </div>

                            <h6 className="mt-3 mb-1">
                                {review.title}
                            </h6>

                            <p className="small text-secondary mb-0">
                                {review.comment}
                            </p>

                            <Badge color="light" className="text-success mt-2">
                                Verified Customer
                            </Badge>
                        </CardBody>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default RatingsReviewsTab;
