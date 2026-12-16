import React from "react";
import { Breadcrumb, BreadcrumbItem, CardBody, Col, Label, Row } from "reactstrap";
import SalesPeriod from "../../components/returnsinsights/SalesPeriod";
import SelectFilters from "../../components/returnsinsights/SelectFilters";
import ListingLevelReportList from "../../components/returnsinsights/ListingLevelReportList";
import ReturnsOverview from "../../components/returnsinsights/ReturnsOverview";
import ReasonWiseBreakup from "../../components/returnsinsights/ReasonWiseBreakup";
import ProductPerformance from "../../components/returnsinsights/ProductPerformance ";
import PreDispatchCancellations from "../../components/returnsinsights/PreDispatchCancellations";
import PostDispatchCancellations from "../../components/returnsinsights/PostDispatchCancellations";


const ReturnsInsights = () => {
    return (
        <>
            <Row className="align-items-center">
                <Col md="6">
                    <Breadcrumb className="my-2">
                        <BreadcrumbItem>
                            <h5 className="mb-0">Returns Insights</h5>
                        </BreadcrumbItem>

                        <BreadcrumbItem active>
                            Orders
                        </BreadcrumbItem>
                    </Breadcrumb>
                </Col>
            </Row>


            <Row>
                <Col md="5">
                    <Label className="small">Sales Period (29 Nov 26)</Label>
                    <SalesPeriod />
                </Col>
                <Col md="7">
                    <Label className="small">Select Filter</Label>
                    <SelectFilters />
                </Col>

                <Col md="12">
                    <ListingLevelReportList />
                </Col>
            </Row>


            <Row>
                <ReturnsOverview />
            </Row>


            <Row>
                <ReasonWiseBreakup />
            </Row>

            {/* <Row className="mt-3">
                <PreDispatchCancellations/>
            </Row>

            <Row className="mt-3">
                <PostDispatchCancellations/>
            </Row> */}

            <Row>
                <ProductPerformance />
            </Row>


        </>
    );
};

export default ReturnsInsights;