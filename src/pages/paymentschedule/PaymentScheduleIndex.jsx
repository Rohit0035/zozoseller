import React from 'react';
import { Breadcrumb, BreadcrumbItem } from 'reactstrap';
import PaymentScheduleNavLinks from '../../components/paymentschedulesection/PaymentScheduleNavLinks';

const PaymentScheduleIndex = () => {
    return (
        <>
            <Breadcrumb className='my-2'>
                <BreadcrumbItem>
                    <h5>Payment Schedule</h5>
                </BreadcrumbItem>
                <BreadcrumbItem active>
                    Payments Overview
                </BreadcrumbItem>
            </Breadcrumb>

           <PaymentScheduleNavLinks/>
        </>
    );
};

export default PaymentScheduleIndex;
