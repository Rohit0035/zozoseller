
import React, { useState } from "react";
import {
    Offcanvas,
    OffcanvasHeader,
    OffcanvasBody,
    Button,
    Badge,
    Card,
    CardBody,
    Row,
    Col,
} from "reactstrap";

import {
    FiTruck,
    FiInfo,
} from "react-icons/fi";

import { FaRegCommentAlt } from "react-icons/fa";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import ProImg from "../../assets/images/seller/pro-1.jpg";
import ReturnTrackingUpdates from "./ReturnTrackingUpdates";

const ReturnDetailSidebar = ({ isOpen, toggle, data = {} }) => {

    const [showTrackingUpdates, setShowTrackingUpdates] = useState(false);

    const returnData = {
        trackingId: "EMPC6773101794",
        trackingType: "eKart-Non Large",
        approvedDate: "November 24, 2026",
        status: "In Transit",
        returnType: "RTO / Logistics Return",
        deliveryMessage: "Reaching you by 8 Dec",
        orderId: "OD439182298563121100",
        returnId: "10353911180191623653954344",
        returnReason: "ORC_validated with customer",
        additionalNotes: "ORC_validated with customer",
        productName:
            "ZIPRAVEL Unisex Black & Yellow Printed Sports Duffel Bag with Strap Gym Duffel Bag",
        productImage: "https://placehold.co/100x100?text=Bag",
        orderItemId: "439182298563121100",
        fsn: "DFBHS3QEZHZQAP6N",
        sku: "ZRGBS326002B",
        sellingPrice: "₹392.0",
        quantity: 1,

        statuses: [
            {
                title: "Return Created",
                date: "24 Nov, 4:48 PM",
                description: "Return request initiated",
            },
            {
                title: "Return Approved",
                date: "24 Nov, 4:48 PM",
                description: "Return request approved",
            },
            {
                title: "In Transit",
                date: "19 Nov, 4:09 AM",
                description: "Shipment is on the way",
            },
            {
                title: "Return Delivered",
                date: "8 Dec, Expected",
                description: "Return reaching seller",
            },
        ],

        ...data,
    };

    return (
        <>
            <Offcanvas
                isOpen={isOpen}
                toggle={toggle}
                direction="end"
                style={{ width: "min(510px, 100vw)" }}
            >
                <OffcanvasHeader
                    toggle={toggle}
                    className="border-bottom text-st fw-normal"
                >
                    <span className="small fw-bold">
                        Return Details
                    </span>
                </OffcanvasHeader>

                <OffcanvasBody className="p-3">

                    <div className="small mb-3">

                        <Row className="mb-2">
                            <Col xs="4" className="text-secondary">
                                Tracking ID:
                            </Col>

                            <Col xs="8">
                                <span className="fw-semibold text-dark">
                                    {returnData.trackingId}
                                </span>

                                <span className="text-secondary ms-2">
                                    ({returnData.trackingType})
                                </span>
                            </Col>
                        </Row>

                        <Row className="mb-2">
                            <Col xs="4" className="text-secondary">
                                Return Approved:
                            </Col>

                            <Col xs="8">
                                {returnData.approvedDate}
                            </Col>
                        </Row>

                        <Row className="mb-2">
                            <Col xs="4" className="text-secondary">
                                Current Status:
                            </Col>

                            <Col xs="8" className="d-flex flex-wrap gap-1">
                                <Badge
                                    color="light"
                                    className="text-dark fw-normal px-2 py-1"
                                >
                                    {returnData.status}
                                </Badge>

                                <Badge
                                    color="light"
                                    className="text-dark fw-normal px-2 py-1"
                                >
                                    {returnData.returnType}
                                </Badge>
                            </Col>
                        </Row>

                    </div>

                    <Card
                        color="light"
                        className="border-0 rounded-3 my-4"
                    >
                        <CardBody className="p-3">

                            <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">

                                <Badge
                                    color="primary"
                                    className="text-white fw-normal px-3 py-2"
                                >
                                    {returnData.status}

                                    <FiInfo
                                        className="ms-2 text-white"
                                        size={12}
                                    />

                                    <span className="ms-2 text-white">
                                        {returnData.deliveryMessage}
                                    </span>
                                </Badge>

                                <Button
                                onClick={() => setShowTrackingUpdates(true)}
                                    outline
                                    color="primary"
                                    size="sm"
                                    className="rounded-3 d-flex align-items-center gap-2"
                                >
                                    <FiTruck size={17} />
                                    See All Updates
                                </Button>

                            </div>

                            <Swiper
                                modules={[Navigation]}
                                navigation
                                slidesPerView={2}
                                spaceBetween={12}
                            >
                                {returnData.statuses.map((status, index) => (
                                    <SwiperSlide key={index}>
                                        <div className="p-2">

                                            <div className="d-flex align-items-center mb-3">

                                                <span
                                                    className="rounded-circle border border-primary bg-white"
                                                    style={{
                                                        width: 12,
                                                        height: 12,
                                                        flexShrink: 0,
                                                    }}
                                                />

                                                <div className="border-top border-primary flex-grow-1" />

                                                <span
                                                    className="rounded-circle border border-primary bg-white"
                                                    style={{
                                                        width: 12,
                                                        height: 12,
                                                        flexShrink: 0,
                                                    }}
                                                />

                                            </div>

                                            <div className="fw-semibold small">
                                                {status.title}
                                            </div>

                                            <div className="text-secondary small">
                                                {status.date}
                                            </div>

                                            <div className="text-secondary small mt-1">
                                                {status.description}
                                            </div>

                                        </div>
                                    </SwiperSlide>
                                ))}
                            </Swiper>

                        </CardBody>
                    </Card>

                    <div className="small mb-3">

                        <div className="mb-2">
                            <span className="fw-semibold">
                                Order ID:
                            </span>

                            <span className="ms-2">
                                {returnData.orderId}
                            </span>
                        </div>

                        <div>
                            <span className="fw-semibold">
                                Return ID:
                            </span>

                            <span className="ms-2 text-secondary">
                                {returnData.returnId}
                            </span>
                        </div>

                    </div>

                    {/* Customer Voice + Product */}
                    <Row className="g-2">

                        {/* Customer Voice */}
                        <Col xs="4">
                            <Card
                                color="primary"
                                className="bg-opacity-10 border-0 rounded-3 h-100"
                            >
                                <CardBody className="p-2">

                                    <div className="fw-semibold small mb-3 d-flex align-items-center gap-2">
                                        Customer Voice
                                        <FaRegCommentAlt size={16} />
                                    </div>

                                    <div className="small mb-2">

                                        <div className="text-decoration-underline mb-1">
                                            Return Reason:
                                        </div>

                                        <div className="text-secondary">
                                            {returnData.returnReason}
                                        </div>

                                    </div>

                                    <div className="small">

                                        <div className="text-decoration-underline mb-1">
                                            Additional Notes:
                                        </div>

                                        <div className="text-secondary">
                                            {returnData.additionalNotes}
                                        </div>

                                    </div>

                                </CardBody>
                            </Card>
                        </Col>
                        <Col xs="8">
                            <Card className="border rounded-3 h-100">
                                <CardBody className="p-2">
                                    <div className="d-flex gap-2">

                                        <img
                                            src={ProImg}
                                            alt="Product"
                                            className="rounded object-fit-cover"
                                            style={{
                                                width: 42,
                                                height: 42,
                                                flexShrink: 0,
                                            }}
                                        />

                                        <div className="small flex-grow-1">
                                            <div>
                                                {returnData.productName}
                                            </div>
                                        </div>

                                        <Badge
                                            color="light"
                                            className="text-dark rounded-circle border"
                                            style={{
                                                width: 22,
                                                height: 22,
                                            }}
                                        >
                                            {returnData.quantity}
                                        </Badge>

                                    </div>

                                    <hr className="my-2" />

                                    <div className="small text-secondary">

                                        <Row className="mb-1">
                                            <Col xs="6">
                                                Order Item ID:
                                            </Col>

                                            <Col xs="6">
                                                {returnData.orderItemId}
                                            </Col>
                                        </Row>

                                        <Row className="mb-1">
                                            <Col xs="6">
                                                FSN:
                                            </Col>

                                            <Col xs="6">
                                                {returnData.fsn}
                                            </Col>
                                        </Row>

                                        <Row className="mb-1">
                                            <Col xs="6">
                                                SKU ID:
                                            </Col>

                                            <Col xs="6">
                                                {returnData.sku}
                                            </Col>
                                        </Row>

                                        <Row>
                                            <Col xs="6">
                                                Selling Price:
                                            </Col>

                                            <Col xs="6">
                                                {returnData.sellingPrice}
                                            </Col>
                                        </Row>

                                    </div>

                                </CardBody>
                            </Card>
                        </Col>

                    </Row>

                </OffcanvasBody>
            </Offcanvas>
            <ReturnTrackingUpdates
                isOpen={showTrackingUpdates}
                toggle={() => setShowTrackingUpdates(false)}
                trackingId={returnData.trackingId}
                updates={returnData.trackingUpdates || []}
            />
        </>

    );
};

export default ReturnDetailSidebar;
