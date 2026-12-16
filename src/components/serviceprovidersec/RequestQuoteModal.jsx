import React, { useState } from "react";
import {
    Modal,
    ModalHeader,
    ModalBody,
    ModalFooter,
    Form,
    FormGroup,
    Label,
    Input,
    Button,
    Row,
    Col,
    Badge,
} from "reactstrap";

import Select from "react-select";
import PerfectScrollbar from "react-perfect-scrollbar";
import "react-perfect-scrollbar/dist/css/styles.css";

import {
    FiFileText,
    FiUser,
    FiMail,
    FiPhone,
    FiSend,
    FiX,
} from "react-icons/fi";

const RequestQuoteModal = ({ isOpen, toggle }) => {
    const [status, setStatus] = useState("Pending");

    const budgetOptions = [
        { value: "Below ₹5,000", label: "Below ₹5,000" },
        { value: "₹5,000 - ₹10,000", label: "₹5,000 - ₹10,000" },
        { value: "₹10,000 - ₹25,000", label: "₹10,000 - ₹25,000" },
        { value: "₹25,000 - ₹50,000", label: "₹25,000 - ₹50,000" },
        { value: "Above ₹50,000", label: "Above ₹50,000" },
    ];

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus("Submitted");
    };

    const handleClose = () => {
        setStatus("Pending");
        toggle();
    };

    return (
        <Modal
            isOpen={isOpen}
            toggle={handleClose}
            centered
            size="lg"
            backdrop="static"
        >
            <Form onSubmit={handleSubmit}>
                <ModalHeader toggle={handleClose} className="border-bottom">
                    <div>
                        <h5 className="fw-bold mb-1">
                            Request a Quote
                        </h5>
                        <small className="text-secondary fw-normal">
                            Share your requirements with the service provider.
                        </small>
                    </div>
                </ModalHeader>

                <ModalBody className="p-0">
                    <PerfectScrollbar
                        options={{
                            wheelPropagation: false,
                            suppressScrollX: true,
                        }}
                        style={{
                            maxHeight: "65vh",
                            padding: "1.5rem",
                        }}
                    >
                        <div className="bg-light rounded p-3 mb-4">
                            <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
                                <div>
                                    <h6 className="fw-bold mb-1">ZOZO KART</h6>
                                    <small className="text-secondary">
                                        Service Provider
                                    </small>
                                </div>

                                <div>
                                    <small className="text-secondary me-2">
                                        Status:
                                    </small>
                                    <Badge color={status === "Submitted" ? "success" : "warning"}>
                                        {status}
                                    </Badge>
                                </div>
                            </div>
                        </div>

                        <h6 className="fw-bold mb-3">Contact Information</h6>

                        <Row>
                            <Col md="6">
                                <FormGroup>
                                    <Label className="small fw-semibold">
                                        <FiUser className="me-1" />
                                        Full Name *
                                    </Label>
                                    <Input
                                        type="text"
                                        placeholder="Enter your full name"
                                        required
                                    />
                                </FormGroup>
                            </Col>

                            <Col md="6">
                                <FormGroup>
                                    <Label className="small fw-semibold">
                                        <FiMail className="me-1" />
                                        Email Address *
                                    </Label>
                                    <Input
                                        type="email"
                                        placeholder="Enter your email address"
                                        required
                                    />
                                </FormGroup>
                            </Col>
                        </Row>

                        <FormGroup>
                            <Label className="small fw-semibold">
                                <FiPhone className="me-1" />
                                Mobile Number *
                            </Label>
                            <div className="input-group">
                                <span className="input-group-text bg-light">
                                    +91
                                </span>
                                <Input
                                    type="tel"
                                    placeholder="Enter 10-digit mobile number"
                                    maxLength="10"
                                    pattern="[0-9]{10}"
                                    required
                                />
                            </div>
                        </FormGroup>

                        <hr className="my-4" />

                        <h6 className="fw-bold mb-3">Service Requirements</h6>

                        <FormGroup>
                            <Label className="small fw-semibold">
                                Describe Your Requirements *
                            </Label>
                            <Input
                                type="textarea"
                                rows="4"
                                maxLength="500"
                                placeholder="Describe the services you need..."
                                required
                            />
                            <small className="text-secondary">
                                Maximum 500 characters.
                            </small>
                        </FormGroup>

                        <FormGroup>
                            <Label className="small fw-semibold">
                                Approximate Budget (Optional)
                            </Label>
                            <Select
                                options={budgetOptions}
                                placeholder="Select your approximate budget"
                                isClearable
                                menuPlacement="auto"
                            />
                        </FormGroup>

                        <div className="bg-light rounded p-3">
                            <small className="text-secondary">
                                Your contact details and requirements will be
                                shared with the selected service provider for
                                quotation purposes.
                            </small>
                        </div>
                    </PerfectScrollbar>
                </ModalBody>

                <ModalFooter>
                    <Button
                        color="light"
                        className="border"
                        type="button"
                        onClick={handleClose}
                    >
                        <FiX className="me-1" />
                        Cancel
                    </Button>

                    <Button color="primary" type="submit">
                        <FiSend className="me-2" />
                        Submit Request
                    </Button>
                </ModalFooter>
            </Form>
        </Modal>
    );
};

export default RequestQuoteModal;