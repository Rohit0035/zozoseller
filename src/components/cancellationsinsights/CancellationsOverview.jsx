
import React, { useState } from "react";
import {
    Breadcrumb,
    BreadcrumbItem,
    Card,
    CardBody,
    Col,
    Nav,
    NavItem,
    NavLink,
    Row,
    TabContent,
    TabPane
} from "reactstrap";
import classnames from "classnames";
import SalesPeriod from "./overview/SalesPeriod";
import SelectFilters from "./overview/SelectFilters";
import CancellationHeader from "./overview/CancellationHeader";
import OverviewTabs from "./overview/OverviewTabs";
import PreDispatchCancellations from "./overview/PreDispatchCancellations";
import PostDispatchCancellations from "./overview/PostDispatchCancellations";
import ProductPerformance from "./overview/ProductPerformance ";
import { Link } from "react-router-dom";
const CancellationsOverview = () => {


    return (
        <>

            <Row className="mt-3">
                <Col md="5">
                    <SalesPeriod />
                </Col>
                <Col md="7">
                    <SelectFilters />
                </Col>
            </Row>
            <Row className="mt-3">
                <CancellationHeader />
            </Row>

            <Row>
                <OverviewTabs />
            </Row>


            <Row className="mt-4">
                <Col>
                    <h6 className="mb-0 text-secondary">
                        Pre Dispatch Cancellations
                    </h6>
                </Col>
                <Col xs="auto">
                    <Link to="/reason-wise-breakup-cancellation" color="primary" size="sm" className="text-decoration-none">
                        Show all
                    </Link>
                </Col>
                <Col md="12">
                    <PreDispatchCancellations />
                </Col>
            </Row>

            <Row className="mt-4">
                <Col>
                    <h6 className="mb-0 text-secondary">
                        Post Dispatch Cancellations (Logistics Returns)
                    </h6>
                </Col>
                <Col xs="auto">
                    <Link to="/reason-wise-breakup-cancellation" color="primary" size="sm" className="text-decoration-none">
                        Show all
                    </Link>
                </Col>
                <Col md="12">
                    <PostDispatchCancellations />
                </Col>
            </Row>

            <Row className="mt-3">
                <ProductPerformance />
            </Row>
        </>
    );
};

export default CancellationsOverview;
