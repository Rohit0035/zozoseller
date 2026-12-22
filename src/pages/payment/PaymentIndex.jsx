import React, { useState } from "react";
import { Link } from 'react-router-dom';
import { Breadcrumb, BreadcrumbItem, Button, Col, Container, Nav, Row } from 'reactstrap';
import UpcomingPayments from './UpcomingPayments';
import EarningsSummary from '../../components/payments/EarningsSummary';
import HelpfulLinks from '../../components/payments/HelpfulLinks';
import GrowYourBusiness from '../../components/payments/GrowYourBusiness';
import SettlementSidebar from '../../components/payments/SettlementSidebar';

const PaymentIndex = () => {

    const [settlementOpen, setSettlementOpen] = useState(false);

    const toggleSettlement = () => {
        setSettlementOpen((prev) => !prev);
    };

    return (
        <>

            <Row>
                <Col md="6">
                    <Breadcrumb className='my-2'>
                        <BreadcrumbItem>
                            <h5>Payments Overview</h5>
                        </BreadcrumbItem>
                        <BreadcrumbItem active>
                            Payment
                        </BreadcrumbItem>
                    </Breadcrumb>
                </Col>
                <Col md="6">
                    <div className='d-flex justify-content-end justify-content-md-end'>
                        <Link to="/payment-report" className='btn btn-warning  border-0 text-white btn-sm me-1'>Download Invoice / Reports</Link>
                        <Link to="#" onClick={() => setSettlementOpen(true)} className='btn btn-light bg-light border btn-sm me-1'>View Statements</Link>
                        <Link to="/settlement-dashboard" className='btn btn-primary btn-sm'>View Order-wise Settlements</Link>
                    </div>
                </Col>
            </Row>

            <Row>
                <Col lg="12">
                    <EarningsSummary />
                </Col>
            </Row>


            <Row className='mt-3'>
                <Col md="12">
                    <UpcomingPayments />
                </Col>
            </Row>


            <Row className='mt-4'>
                <HelpfulLinks />
            </Row>

            <Row className='mt-4 mb-3'>
                <GrowYourBusiness />
            </Row>

            {/* SettlementSidebar  */}
            <SettlementSidebar
                isOpen={settlementOpen}
                toggle={toggleSettlement}
            />
        </>
    );
};

export default PaymentIndex;
