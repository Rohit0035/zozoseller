
import React from "react";
import { Button } from "reactstrap";

const PaymentDetailsTypeFilters = ({
    paymentPeriod,
    setPaymentPeriod,
    paymentType,
    setPaymentType,
}) => {
    return (
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-3">

            <div className="d-flex flex-wrap align-items-center gap-3">
                <div>
                    <small className="text-muted d-block mb-1">
                        Payment Period
                    </small>

                    <div className="btn-group">
                        <Button
                            size="sm"
                            color={paymentPeriod === "Upcoming" ? "primary" : "dark"}
                            outline={paymentPeriod !== "Upcoming"}
                            onClick={() => setPaymentPeriod("Upcoming")}
                        >
                            Upcoming Payment
                        </Button>

                        <Button
                            size="sm"
                            color={paymentPeriod === "Previous" ? "primary" : "dark"}
                            outline={paymentPeriod !== "Previous"}
                            onClick={() => setPaymentPeriod("Previous")}
                        >
                            Previous Payment
                        </Button>
                    </div>
                </div>

                <div>
                    <small className="text-muted d-block mb-1">
                        Payment Type
                    </small>

                    <div className="btn-group">
                        <Button
                            size="sm"
                            color={paymentType === "Postpaid" ? "primary" : "dark"}
                            outline={paymentType !== "Postpaid"}
                            onClick={() => setPaymentType("Postpaid")}
                        >
                            Postpaid
                        </Button>

                        <Button
                            size="sm"
                            color={paymentType === "Prepaid" ? "primary" : "dark"}
                            outline={paymentType !== "Prepaid"}
                            onClick={() => setPaymentType("Prepaid")}
                        >
                            Prepaid
                        </Button>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default PaymentDetailsTypeFilters;
