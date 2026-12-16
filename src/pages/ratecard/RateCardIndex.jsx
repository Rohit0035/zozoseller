
import React from "react";
import { Card, CardBody, Row, Col, Badge, Breadcrumb, BreadcrumbItem } from "reactstrap";
import { FaIndianRupeeSign } from "react-icons/fa6";
import RateCardFilters from "../../components/ratecardsection/RateCardFilters";
import RateCardInfoBadge from "../../components/ratecardsection/RateCardInfoBadge";
import RateCardNavLinks from "../../components/ratecardsection/RateCardNavLinks";

const RateCardIndex = () => {
    const rateCards = [
        {
            title: "Commission Rate",
            value: "12%",
            description: "Applicable commission",
        },
        {
            title: "Fixed Fee",
            value: "₹25",
            description: "Per order",
        },
        {
            title: "Collection Fee",
            value: "2%",
            description: "Payment collection",
        },
        {
            title: "Shipping Fee",
            value: "₹45",
            description: "Average shipping charge",
        },
    ];

    return (

        <>

            <Row>
                <Col md="12">
                    <Breadcrumb className='my-2'>
                        <BreadcrumbItem>
                            <h5>Rate Card History</h5>
                        </BreadcrumbItem>
                        <BreadcrumbItem active>
                            Payments Overview
                        </BreadcrumbItem>
                    </Breadcrumb>
                </Col>
            </Row>

            {/* filter */}
            <RateCardFilters />

            {/* infobage */}
            <RateCardInfoBadge/>

            {/* navlinks */}
            <RateCardNavLinks/>
        </>

    );
};

export default RateCardIndex;
