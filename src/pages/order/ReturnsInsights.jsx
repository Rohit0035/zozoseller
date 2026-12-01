import React from "react";
import { Breadcrumb, BreadcrumbItem, Col, Row } from "reactstrap";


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
                
            </Row>
        </>
    );
};

export default ReturnsInsights;