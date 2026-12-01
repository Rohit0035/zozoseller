
import React from "react";
import {
    Modal,
    ModalHeader,
    ModalBody,
    Button,
    Badge,
    Row,
    Col
} from "reactstrap";

import PerfectScrollbar from "react-perfect-scrollbar";
import "react-perfect-scrollbar/dist/css/styles.css";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import {
    FiPackage,
    FiTruck,
    FiList,
    FiUser,
    FiCopy,
    FiExternalLink,
    FiChevronLeft,
    FiChevronRight
} from "react-icons/fi";

import ProImg from "../../assets/images/seller/pro-1.jpg";
import { FaBox } from "react-icons/fa";

const defaultOrder = {
    orderId: "OD439193628734202100",
    orderedOn: "19 November, 03:06 PM",
    dispatchAfter: "20 November, 12:00 PM",
    dispatchBefore: "21 November, 12:00 PM",

    paymentType: "Postpaid",
    marketplace: "Flipkart",

    trackingId: "FMPC6777927420",

    tracking: [
        {
            title: "Order Placed",
            date: "19 November, 03:06 PM",
            completed: true
        },
        {
            title: "Processing",
            date: "20 November, 12:25 PM",
            completed: true
        },
        {
            title: "Accepted",
            date: "20 November, 12:25 PM",
            completed: true
        },
        {
            title: "Ready to Dispatch",
            date: "20 November, 12:43 PM",
            completed: true
        },
        {
            title: "Dispatched",
            date: "20 November, 01:57 PM",
            completed: true
        },
        {
            title: "Delivered",
            date: "",
            completed: false
        }
    ],

    items: [
        {
            id: "439193628734202100",
            name: "ZIPRAVEL Navy Blue Fabric Executive Laptop Messenger Bag With Multiple Compartments",
            sku: "ZRLBS326002C",
            fsn: "BAGHRQHPR8GWSP9V",
            quantity: 1,
            image: ProImg,
            itemValue: 418,
            burnShare: 0,
            customerShare: 0,
            soldPrice: 418
        }
    ],

    customer: {
        name: "Durjoy Bhakta",
        address: "Beledanga tulshibagan, Beldanga tulshibagan, Maslandapur",
        city: "West Bengal",
        pincode: "743289"
    }
};

// Copy button
const CopyButton = ({ value }) => (
    <Button
        color="link"
        size="sm"
        className="p-0 ms-1 text-dark"
        onClick={() => navigator.clipboard?.writeText(String(value))}
        title="Copy"
    >
        <FiCopy size={13} />
    </Button>
);

// Section heading
const SectionTitle = ({ icon: Icon, children }) => (
    <div className="d-flex align-items-center gap-2 mb-2">
        <Icon size={18} />
        <span className="fw-semibold text-secondary small">
            {children}
        </span>
    </div>
);

// Order details modal
const OrderDetailsModal = ({
    isOpen,
    toggle,
    order = defaultOrder
}) => {

    const swiperRef = React.useRef(null);

    const goPrevious = () => {
        swiperRef.current?.slidePrev();
    };

    const goNext = () => {
        swiperRef.current?.slideNext();
    };

    return (
        <Modal
            isOpen={isOpen}
            toggle={toggle}
            centered
            size="lg"
            backdrop="static"
            scrollable={false}
            contentClassName="order-detail-modal"
            className="small"
        >

            {/* HEADER */}

            <ModalHeader
                toggle={toggle}
                className="order-modal-header"
            >
                <span className="small h5">
                    Order ID: {order.orderId}
                </span>
            </ModalHeader>

            <ModalBody className="order-modal-body">

                <PerfectScrollbar
                    options={{
                        suppressScrollX: true,
                        wheelPropagation: false
                    }}
                    style={{
                        maxHeight: "390px",
                        paddingRight: "12px"
                    }}
                >

                    <div className="order-content">

                        {/* ORDER DETAILS */}

                        <section className="order-section mb-3">

                            <h6 className="text-st fw-bold mb-2">
                                <span className="me-2 " size="10">
                                    <FaBox />
                                </span>
                                Order Details
                            </h6>

                            <div className="ms-4">

                                <div className="d-flex gap-2">

                                    <Badge
                                        color="primary"
                                        className="order-badge"
                                    >
                                        {order.paymentType}
                                    </Badge>

                                    <Badge
                                        color="primary"
                                        className="order-badge"
                                    >
                                        {order.marketplace}
                                    </Badge>

                                </div>

                                <div className="order-muted-text">

                                    <div>
                                        Ordered On: {order.orderedOn}
                                    </div>

                                    <div>
                                        Dispatch After: {order.dispatchAfter}
                                    </div>

                                    <div>
                                        Dispatch Before: {order.dispatchBefore}
                                    </div>

                                </div>

                            </div>

                        </section>


                        {/* SHIPMENT DETAILS */}

                        <section className="mb-4">

                            <h6 className="text-st fw-bold mb-2">
                                <span className="me-2 " size="10">
                                    <FiTruck />
                                </span>
                                Shipment Details
                            </h6>

                            <div className="ms-4">

                                <div className="small text-secondary mb-3">
                                    Tracking ID: {order.trackingId}
                                    <CopyButton value={order.trackingId} />
                                </div>

                                <Swiper
                                    modules={[Navigation]}
                                    navigation
                                    slidesPerView={3}
                                    initialSlide={Math.max(
                                        0,
                                        order.tracking.findIndex(
                                            step => step.title === "Ready to Dispatch"
                                        )
                                    )}
                                    spaceBetween={0}
                                >
                                    {order.tracking.map((step, index) => (
                                        <SwiperSlide key={step.title}>
                                            <div className="position-relative">

                                                <div
                                                    className={`rounded-circle border border-2 ${step.completed
                                                        ? "border-primary"
                                                        : "border-light"
                                                        } bg-white`}
                                                    style={{
                                                        width: 11,
                                                        height: 11,
                                                        position: "relative",
                                                        zIndex: 2
                                                    }}
                                                />

                                                <div className="small mt-2 text-dark">
                                                    {step.title}
                                                </div>

                                                <div className="text-secondary"
                                                    style={{ fontSize: "10px" }}>
                                                    {step.date}
                                                </div>

                                            </div>
                                        </SwiperSlide>
                                    ))}
                                </Swiper>

                            </div>
                        </section>


                        {/* ITEMS */}

                        <section className="order-section mb-3">

                            <h6 className="text-st fw-bold mb-2">
                                <span className="me-2 " size="10">
                                    <FiList />
                                </span>
                                Items
                            </h6>

                            {order.items.map((item) => (

                                <div
                                    key={item.id}
                                    className="order-item-card ms-4"
                                >

                                    {/* ITEM ID */}

                                    <div className="order-item-header">

                                        Item ID: {item.id}

                                        <CopyButton value={item.id} />

                                    </div>


                                    <div className="order-item-content">

                                        {/* PRODUCT DETAILS */}

                                        <Row className="align-items-center g-2">

                                            <Col xs="2">

                                                <div className="order-product-image d-flex align-items-center gap-2">
                                                    <span
                                                        className="d-flex align-items-center justify-content-center bg-light border rounded-2 fw-semibold text-dark"
                                                        style={{
                                                            width: "24px",
                                                            height: "24px",
                                                            fontSize: "12px",
                                                            flexShrink: 0
                                                        }}
                                                    >
                                                        {item.quantity || 8}
                                                    </span>

                                                    <img
                                                        src={item.image || ProImg}
                                                        alt={item.name}
                                                        style={{
                                                            width: "80px",
                                                            height: "80px",
                                                            objectFit: "contain"
                                                        }}
                                                    />
                                                </div>

                                            </Col>

                                            <Col xs="10">

                                                <div className="order-product-name">

                                                    {item.name}

                                                    <FiExternalLink
                                                        size={12}
                                                        className="ms-1"
                                                    />

                                                </div>

                                                <div className="order-product-meta">

                                                    SKU ID: {item.sku}

                                                    <CopyButton value={item.sku} />

                                                </div>

                                                <div className="order-product-meta">

                                                    FSN ID: {item.fsn}

                                                    <CopyButton value={item.fsn} />

                                                </div>

                                            </Col>

                                        </Row>


                                        {/* PRICE DETAILS */}

                                        <div className="order-price-details">

                                            {[
                                                ["Item Value", item.itemValue],
                                                ["Flipkart Burn Share", item.burnShare],
                                                ["Your Burn Share", item.customerShare],
                                                ["Sold to customer at", item.soldPrice]
                                            ].map(([label, value]) => (

                                                <div
                                                    key={label}
                                                    className="order-price-row"
                                                >

                                                    <span>{label}:</span>

                                                    <span>
                                                        ₹{Number(value).toLocaleString("en-IN")}
                                                    </span>

                                                </div>

                                            ))}

                                        </div>

                                    </div>

                                </div>

                            ))}

                        </section>


                        {/* CUSTOMER DETAILS */}

                        <section className="order-section mb-2">


                            <h6 className="text-st fw-bold mb-2">
                                <span className="me-2 " size="10">
                                    <FiUser />
                                </span>
                                Customer Details
                            </h6>

                            <div className="ms-4 order-muted-text">

                                <div className="fw-semibold">
                                    {order.customer.name}
                                </div>

                                <div>
                                    {order.customer.address}
                                </div>

                                <div>
                                    {order.customer.city}, {order.customer.pincode}
                                </div>

                            </div>

                        </section>

                    </div>
                </PerfectScrollbar>
                {/* FOOTER */}
                <div className="order-modal-footer text-end">
                    <Button
                        color="primary"
                        className="btn btn-sm"
                        onClick={toggle}
                    >
                        Okay
                    </Button>
                </div>
            </ModalBody>
        </Modal>
    );
};

export default OrderDetailsModal;
