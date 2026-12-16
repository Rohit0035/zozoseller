
import React, { useState } from "react";

import {
    Container,
    Row,
    Col,
    Card,
    CardBody,
    Button,
    Badge,
    Input,
    Label,
    Form,
    Accordion,
    AccordionItem,
    AccordionHeader,
    AccordionBody,
    Modal,
    ModalHeader,
    ModalBody,
    ModalFooter,
    Breadcrumb,
    BreadcrumbItem,
} from "reactstrap";

import {
    FiChevronRight,
    FiChevronDown,
    FiStar,
    FiPaperclip,
    FiArrowRight,
    FiMessageCircle,
    FiClock,
    FiSend,
    FiExternalLink,
    FiThumbsUp,
} from "react-icons/fi";
import ReopenTicketModal from "./ReopenTicketModal";

const ViewSupportTicket = () => {
    const [openAccordion, setOpenAccordion] = useState("");
    const [rating, setRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);
    const [comments, setComments] = useState("");
    const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
    const [attachmentsOpen, setAttachmentsOpen] = useState(false);
    const [needHelp, setNeedHelp] = useState(false);
    const [newIssue, setNewIssue] = useState(false);

    const ticket = {
        referenceNumber: "IN26120816574864905391",
        createdAt: "4:57 pm, Tuesday, Dec 08, 2026",
        updatedAt: "7:06 pm, Thursday, Dec 10, 2026",
        subject:
            "Overview on rate card, marketplace fee and payment cycle",
        issue: "Payments",
        subIssue: "Payment related complaints",
        status: "Closed due to no Response from Seller",
        resolvedAt: "7:06 pm, Thursday, Dec 10, 2026",
        callbackNumber: "+917484913792",
        expectedResolution: "11:59 pm, Saturday, Dec 12, 2026",
    };

    const sessions = [
        {
            id: "1",
            title: "Auto Response",
            date: "7:05 pm, Wednesday, Dec 09, 2026",
            sender: "Auto Response",
            message:
                "We have received your support request. Our team is reviewing your concern and will get back to you shortly.",
            attachments: [],
        },
        {
            id: "2",
            title: "From : Agent",
            date: "7:04 pm, Tuesday, Dec 08, 2026",
            sender: "Support Agent",
            message:
                "Dear Seller, we have reviewed your concern regarding the payment cycle and marketplace fee. Please refer to the shared payment reports for more details.",
            attachments: [
                "Payment_Report_December.pdf",
                "Marketplace_Fee_Details.pdf",
            ],
        },
        {
            id: "3",
            title: "Auto Response",
            date: "4:57 pm, Tuesday, Dec 08, 2026",
            sender: "Auto Response",
            message:
                "Your ticket has been successfully created. Your reference number is IN26120816574864905391.",
            attachments: [],
        },
        {
            id: "4",
            title: "From : Seller",
            date: "4:57 pm, Tuesday, Dec 08, 2026",
            sender: "Seller",
            message:
                "Hello Support Team, I need clarification regarding the rate card, marketplace fee and payment cycle.",
            attachments: [],
        },
    ];

    const attachments = [
        "Payment_Report_December.pdf",
        "Marketplace_Fee_Details.pdf",
    ];

    const toggleAccordion = (id) => {
        setOpenAccordion((prev) => (prev === id ? "" : id));
    };

    const handleFeedback = (e) => {
        e.preventDefault();

        if (!rating) return;

        const feedbackData = {
            referenceNumber: ticket.referenceNumber,
            rating,
            comments,
        };

        console.log("Feedback Submitted:", feedbackData);

        setFeedbackSubmitted(true);
    };

    const handleNeedHelp = () => {
        setNeedHelp(true);
    };

    const handleNewIssue = () => {
        setNewIssue(true);
    };

    const [reopenModal, setReopenModal] = useState(false);

    return (
        <>
            <div className="bg-white min-vh-100">

                {/* Page Header */}

                <div className=" border-bottom ">
                    <Container fluid>

                        <div className="">

                            <Breadcrumb className='my-2'>
                                <BreadcrumbItem>
                                    <h5>My Tickets</h5>
                                </BreadcrumbItem>
                                <BreadcrumbItem active>
                                    View Support Ticket
                                </BreadcrumbItem>
                            </Breadcrumb>
                        </div>

                    </Container>
                </div>

                {/* Main Content */}

                <Container fluid className="px-3 px-md-4 py-4">

                    <Row className="g-4">

                        {/* LEFT COLUMN */}

                        <Col xs="12" lg="6">

                            {/* Ticket Information */}

                            <div className="px-1 px-md-2">

                                {[
                                    ["Reference Number:", ticket.referenceNumber, true],
                                    ["Created at:", ticket.createdAt],
                                    ["Last Updated at:", ticket.updatedAt],
                                    ["Subject:", ticket.subject, true],
                                    ["Issue:", ticket.issue],
                                    ["Sub Issue:", ticket.subIssue],
                                    ["Status:", ticket.status, false, true],
                                    ["Resolved at:", ticket.resolvedAt],
                                    ["Callback Number:", ticket.callbackNumber],
                                    ["Expected Resolution Time:", ticket.expectedResolution],
                                ].map((item, index) => (
                                    <Row
                                        key={index}
                                        className="mb-3 align-items-start"
                                    >
                                        <Col xs="4" md="4">
                                            <small className="text-secondary">
                                                {item[0]}
                                            </small>
                                        </Col>

                                        <Col xs="8" md="8">

                                            {item[3] ? (
                                                <Badge
                                                    color="success"
                                                    className="bg-success rounded-3 px-2 py-2"
                                                    style={{
                                                        fontSize: 11,
                                                        whiteSpace: "normal",
                                                        textAlign: "left",
                                                    }}
                                                >
                                                    {item[1]}
                                                </Badge>
                                            ) : (
                                                <div
                                                    className={`small ${item[2] ? "fw-semibold text-dark" : "text-dark"
                                                        }`}
                                                >
                                                    {item[1]}
                                                </div>
                                            )}

                                        </Col>
                                    </Row>
                                ))}

                            </div>

                            <hr className="my-4" />

                            {/* Latest Reply */}

                            <div className="mb-4">

                                <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">

                                    <h6 className="fw-medium mb-0">
                                        Latest Reply
                                    </h6>

                                    <small className="text-secondary">
                                        From: Auto Response&nbsp; | &nbsp;
                                        {ticket.updatedAt}
                                    </small>

                                </div>

                                <div className="small text-secondary lh-lg">

                                    <p>Hi Seller,</p>

                                    <p>
                                        We hope the solution provided helped resolve the concern.
                                        Since we haven't heard back regarding further action on
                                        this ticket, we are closing this case.
                                    </p>

                                    <p>
                                        Please share your feedback by participating in the survey
                                        on this incident.
                                    </p>

                                    <p className="mb-0">
                                        Warm regards,
                                        <br />
                                        Flipkart Seller Support
                                    </p>

                                </div>

                            </div>

                            {/* Need More Help */}

                            <div className="border-top pt-3 mt-5">

                                <h6 className="fw-medium mb-3">
                                    Need More Help ?
                                </h6>

                                <div className="d-flex flex-wrap align-items-center gap-3">

                                    <Button
                                        color="primary"
                                        size="sm"
                                        className="px-3 py-2"
                                        onClick={() => setReopenModal(true)}
                                    >
                                        I still need help with this ticket
                                    </Button>

                                    <div className="border-start d-none d-md-block" style={{ height: 25 }} />

                                    <Button
                                        color="link"
                                        size="sm"
                                        className="text-primary text-decoration-none p-0"
                                        onClick={handleNewIssue}
                                    >
                                        I have another issue
                                        <FiArrowRight className="ms-1" />
                                    </Button>

                                </div>

                                {needHelp && (
                                    <div className="alert alert-info small mt-3 mb-0">
                                        Your request to continue this support ticket has been
                                        recorded in this demo.
                                        <Button
                                            color="link"
                                            size="sm"
                                            className="p-0 ms-2"
                                            onClick={() => setNeedHelp(false)}
                                        >
                                            Close
                                        </Button>
                                    </div>
                                )}

                                {newIssue && (
                                    <div className="alert alert-info small mt-3 mb-0">
                                        You can create another support ticket from the Help Centre.
                                        <a href="/help-center" className="ms-1">
                                            Go to Help Centre
                                        </a>
                                        <Button
                                            color="link"
                                            size="sm"
                                            className="p-0 ms-2"
                                            onClick={() => setNewIssue(false)}
                                        >
                                            Close
                                        </Button>
                                    </div>
                                )}

                            </div>

                        </Col>

                        {/* RIGHT COLUMN */}

                        <Col xs="12" lg="5" className="ms-lg-auto">

                            {/* Feedback Card */}

                            <Card
                                className="rounded-0 mb-4"
                                style={{
                                    backgroundColor: "#fbfcff",
                                    borderColor: "#dce1e8",
                                }}
                            >
                                <CardBody className="p-3">

                                    <div className="d-flex align-items-center gap-2 mb-3">

                                        <div
                                            className="rounded-circle d-flex align-items-center justify-content-center bg-info-subtle"
                                            style={{
                                                width: 38,
                                                height: 38,
                                            }}
                                        >
                                            <FiStar
                                                size={23}
                                                className="text-warning"
                                            />
                                        </div>

                                        <h6 className="mb-0 fw-normal">
                                            We value your feedback
                                        </h6>

                                    </div>

                                    <hr />

                                    {feedbackSubmitted ? (

                                        <div className="text-center py-3">

                                            <FiThumbsUp
                                                size={32}
                                                className="text-st mb-2"
                                            />

                                            <h6 className="text-st">
                                                Thank you for your feedback!
                                            </h6>

                                            <small className="text-muted">
                                                Your feedback has been submitted successfully.
                                            </small>

                                        </div>

                                    ) : (

                                        <Form onSubmit={handleFeedback}>

                                            <Row className="align-items-center mb-3">

                                                <Col xs="7" sm="7">
                                                    <Label className="small mb-0">
                                                        How satisfied are you with the overall resolution provided?
                                                    </Label>
                                                </Col>

                                                <Col xs="5" sm="5">

                                                    <div className="d-flex align-items-center justify-content-end gap-1">

                                                        {[1, 2, 3, 4, 5].map((star) => (

                                                            <button
                                                                key={star}
                                                                type="button"
                                                                className="btn p-0 border-0 bg-transparent"
                                                                onMouseEnter={() => setHoverRating(star)}
                                                                onMouseLeave={() => setHoverRating(0)}
                                                                onClick={() => setRating(star)}
                                                                aria-label={`Rate ${star} stars`}
                                                            >
                                                                <FiStar
                                                                    size={17}
                                                                    fill={
                                                                        star <= (hoverRating || rating)
                                                                            ? "#ffc107"
                                                                            : "none"
                                                                    }
                                                                    color={
                                                                        star <= (hoverRating || rating)
                                                                            ? "#ffc107"
                                                                            : "#344054"
                                                                    }
                                                                />
                                                            </button>

                                                        ))}

                                                    </div>

                                                </Col>

                                            </Row>

                                            <Row className="align-items-start mb-3">

                                                <Col xs="7" sm="7">
                                                    <Label className="small mb-0">
                                                        Comments (optional)
                                                    </Label>
                                                </Col>

                                                <Col xs="5" sm="5">
                                                    <Input
                                                        type="textarea"
                                                        rows="2"
                                                        value={comments}
                                                        onChange={(e) => setComments(e.target.value)}
                                                        style={{
                                                            resize: "none",
                                                            fontSize: 12,
                                                        }}
                                                    />
                                                </Col>

                                            </Row>

                                            <div className="text-center">

                                                <Button
                                                    color="primary"
                                                    size="sm"
                                                    type="submit"
                                                    disabled={!rating}
                                                    className="px-4"
                                                >
                                                    Submit
                                                </Button>

                                            </div>

                                        </Form>

                                    )}

                                </CardBody>
                            </Card>

                            {/* Previous Ticket Sessions */}

                            <div>

                                <div className="d-flex align-items-center justify-content-between gap-2 mb-2">

                                    <h6 className="fw-normal mb-0">
                                        Previous Ticket Sessions
                                    </h6>

                                    <Button
                                        color="link"
                                        size="sm"
                                        className="p-0 text-decoration-none"
                                        onClick={() => setAttachmentsOpen(true)}
                                    >
                                        View attachments
                                    </Button>

                                </div>

                                <Accordion
                                    open={openAccordion}
                                    toggle={toggleAccordion}
                                    flush
                                >

                                    {sessions.map((session) => (

                                        <AccordionItem key={session.id}>

                                            <AccordionHeader targetId={session.id}>

                                                <div className="d-flex align-items-center justify-content-between w-100 gap-2 pe-2">

                                                    <span className="small text-secondary">
                                                        {session.title}
                                                    </span>

                                                    <small className="text-secondary text-end">
                                                        {session.date}
                                                    </small>

                                                </div>

                                            </AccordionHeader>

                                            <AccordionBody accordionId={session.id}>

                                                <div className="small text-secondary">

                                                    <div className="fw-semibold mb-2 text-dark">
                                                        {session.sender}
                                                    </div>

                                                    <p className="mb-2 lh-lg">
                                                        {session.message}
                                                    </p>

                                                    {session.attachments.length > 0 && (

                                                        <div className="mt-3">

                                                            <div className="fw-semibold mb-2">
                                                                Attachments
                                                            </div>

                                                            {session.attachments.map((file, index) => (

                                                                <div
                                                                    key={index}
                                                                    className="d-flex align-items-center gap-2 mb-2"
                                                                >
                                                                    <FiPaperclip size={14} />

                                                                    <span>{file}</span>

                                                                </div>

                                                            ))}

                                                        </div>

                                                    )}

                                                </div>

                                            </AccordionBody>

                                        </AccordionItem>

                                    ))}

                                </Accordion>

                            </div>

                        </Col>

                    </Row>

                </Container>

                {/* Attachments Modal */}

                <Modal
                    isOpen={attachmentsOpen}
                    toggle={() => setAttachmentsOpen(false)}
                    centered
                >

                    <ModalHeader toggle={() => setAttachmentsOpen(false)}>
                        Ticket Attachments
                    </ModalHeader>

                    <ModalBody>

                        {attachments.map((file, index) => (

                            <div
                                key={index}
                                className="d-flex align-items-center justify-content-between border rounded-2 p-3 mb-2"
                            >

                                <div className="d-flex align-items-center gap-2">
                                    <FiPaperclip className="text-primary" />
                                    <span className="small">{file}</span>
                                </div>

                                <FiExternalLink
                                    className="text-secondary"
                                />

                            </div>

                        ))}

                    </ModalBody>

                    <ModalFooter>
                        <Button
                            color="secondary"
                            outline
                            onClick={() => setAttachmentsOpen(false)}
                        >
                            Close
                        </Button>
                    </ModalFooter>

                </Modal>

            </div>
            {/* model */}
            <ReopenTicketModal
                isOpen={reopenModal}
                toggle={() => setReopenModal(false)}
                onReopen={(data) => {
                    console.log("Reopen Ticket Data:", data);
                }}
                onNewTicket={() => {
                    setReopenModal(false);
                    console.log("Navigate to new ticket page");
                }}
            />
        </>

    );
};

export default ViewSupportTicket;
