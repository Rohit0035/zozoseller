
import React, { useState } from "react";

import {
    Alert,
    Modal,
    ModalBody,
    Button,
    Input,
    Label,
    FormGroup,
} from "reactstrap";

import PerfectScrollbar from "react-perfect-scrollbar";

import {
    FiInfo,
    FiMessageSquare,
    FiX,
    FiStar,
} from "react-icons/fi";

import "react-perfect-scrollbar/dist/css/styles.css";

const ZozoKartFeedback = ({ onSubmitFeedback }) => {
    const [modal, setModal] = useState(false);

    const [rating, setRating] = useState(0);
    const [speed, setSpeed] = useState("");

    const [confusingAreas, setConfusingAreas] = useState([]);

    const [missingFeatures, setMissingFeatures] = useState("");
    const [otherFeedback, setOtherFeedback] = useState("");

    const [submitting, setSubmitting] = useState(false);

    const [showAnnouncement, setShowAnnouncement] = useState(true);


    const speeds = [
        "Significant Delay",
        "Slightly Slower",
        "No Change",
        "Slightly Faster",
        "Significant Time Saver",
    ];

    const areas = [
        "Generate label",
        "Smart group order processing option",
        "Mark RTD",
        "Search",
        "Any other area",
    ];

    const toggleModal = () => {
        if (submitting) return;
        setModal((prev) => !prev);
    };

    const resetForm = () => {
        setRating(0);
        setSpeed("");
        setConfusingAreas([]);
        setMissingFeatures("");
        setOtherFeedback("");
    };

    const handleAreaChange = (area) => {
        setConfusingAreas((prev) =>
            prev.includes(area)
                ? prev.filter((item) => item !== area)
                : [...prev, area]
        );
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!rating || submitting) return;

        const feedbackData = {
            dashboard: "ZOZO KART",
            rating,
            processingSpeed: speed,
            confusingAreas,
            missingFeatures,
            otherFeedback,
        };

        try {
            setSubmitting(true);

            if (onSubmitFeedback) {
                await onSubmitFeedback(feedbackData);
            } else {
                console.log("ZOZO KART Feedback:", feedbackData);
            }

            setModal(false);
            resetForm();
        } catch (error) {
            console.error("Feedback submission failed:", error);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <>
            {/* TOP ANNOUNCEMENT BANNER */}


            {showAnnouncement && (
                <Alert
                    color=""
                    className="bg-light d-flex align-items-center justify-content-between rounded-3 border-0 py-2 px-3 mb-0"
                >
                    <div className="d-flex align-items-center flex-wrap gap-2 small">

                        <FiInfo
                            size={20}
                            className="text-st flex-shrink-0"
                        />

                        <span className="badge bg-danger">
                            New
                        </span>

                        <span className="fw-semibold text-dark">
                            Help us improve:
                        </span>

                        <span className="text-st fw-semibold">
                            We recently changed the order processing flow,
                            please let us know if you are facing any issues.
                        </span>

                    </div>

                    <div className="d-flex align-items-center gap-3 ms-3">

                        <Button
                            color="link"
                            onClick={() => setModal(true)}
                            className="text-st text-decoration-none fw-semibold text-nowrap p-0"
                        >
                            <FiMessageSquare size={19} className="me-2" />
                            Give us feedback
                        </Button>

                        {/* CLOSE ANNOUNCEMENT */}
                        <Button
                            color="link"
                            onClick={() => setShowAnnouncement(false)}
                            className="text-dark p-0 border-0 text-decoration-none"
                            aria-label="Close announcement"
                            title="Close"
                        >
                            <FiX size={20} />
                        </Button>

                    </div>
                </Alert>
            )}



            {/* FEEDBACK MODAL */}

            <Modal
                isOpen={modal}
                toggle={toggleModal}
                centered
                size="md"
                backdrop="static"
                keyboard={false}
                contentClassName="rounded-4 border-0 shadow"
            >

                {/* MODAL HEADER */}

                <div className="d-flex align-items-center justify-content-between px-3 pt-3">

                    <h6 className="mb-0 fw-semibold">
                        New dashboard feedback
                    </h6>

                    <Button
                        color="link"
                        onClick={toggleModal}
                        className="text-dark text-decoration-none p-0 border-0"
                        aria-label="Close"
                    >
                        <FiX size={21} />
                    </Button>

                </div>


                {/* MODAL BODY */}

                <ModalBody className="px-4 pt-3 pb-3">

                    <form onSubmit={handleSubmit}>

                        <PerfectScrollbar
                            options={{
                                suppressScrollX: true,
                                wheelPropagation: false,
                            }}
                            style={{
                                maxHeight: "65vh",
                                paddingRight: "8px",
                            }}
                        >

                            {/* DASHBOARD RATING */}

                            <FormGroup className="mb-4">

                                <Label className="small fw-semibold text-dark">
                                    How would you rate the new dashboard compared
                                    to the old one?*
                                </Label>

                                <div className="d-flex align-items-center gap-3 mt-2 mb-1">

                                    {[1, 2, 3, 4, 5].map((star) => (

                                        <button
                                            key={star}
                                            type="button"
                                            onClick={() => setRating(star)}
                                            className="btn p-0 border-0 bg-transparent"
                                            aria-label={`Rate ${star} out of 5`}
                                        >

                                            <FiStar
                                                size={19}
                                                fill={
                                                    rating >= star
                                                        ? "#ffc107"
                                                        : "none"
                                                }
                                                color={
                                                    rating >= star
                                                        ? "#ffc107"
                                                        : "#d9d9d9"
                                                }
                                            />

                                        </button>

                                    ))}

                                </div>

                                <div className="d-flex justify-content-between text-muted small pe-2">
                                    <span>Much Worse</span>
                                    <span>Much Better</span>
                                </div>

                            </FormGroup>


                            {/* ORDER PROCESSING SPEED */}

                            <FormGroup className="mb-4">

                                <Label className="small fw-semibold text-dark">
                                    How has the update impacted your order
                                    processing speed?
                                </Label>

                                {speeds.map((item, index) => (

                                    <FormGroup
                                        check
                                        className="mb-2"
                                        key={item}
                                    >

                                        <Input
                                            type="radio"
                                            name="processingSpeed"
                                            id={`speed-${index}`}
                                            value={item}
                                            checked={speed === item}
                                            onChange={(e) => setSpeed(e.target.value)}
                                        />

                                        <Label
                                            check
                                            htmlFor={`speed-${index}`}
                                            className="small text-dark"
                                        >
                                            {item}
                                        </Label>

                                    </FormGroup>

                                ))}

                            </FormGroup>


                            {/* CONFUSING AREAS */}

                            <FormGroup className="mb-4">

                                <Label className="small fw-semibold text-dark">
                                    Any area(s) of the new dashboard you find
                                    confusing?
                                </Label>

                                {areas.map((area, index) => (

                                    <FormGroup
                                        check
                                        className="mb-2"
                                        key={area}
                                    >

                                        <Input
                                            type="checkbox"
                                            id={`area-${index}`}
                                            checked={confusingAreas.includes(area)}
                                            onChange={() => handleAreaChange(area)}
                                        />

                                        <Label
                                            check
                                            htmlFor={`area-${index}`}
                                            className="small text-dark"
                                        >
                                            {area}
                                        </Label>

                                    </FormGroup>

                                ))}

                            </FormGroup>


                            {/* OLD VERSION FEATURES */}

                            <FormGroup className="mb-4">

                                <Label className="small fw-semibold text-dark">
                                    Any capability from the older version you miss,
                                    and would like to be brought back?
                                </Label>

                                <Input
                                    type="text"
                                    placeholder="Tell us what you miss"
                                    value={missingFeatures}
                                    maxLength={1000}
                                    onChange={(e) =>
                                        setMissingFeatures(e.target.value)
                                    }
                                    className="form-control"
                                />

                                <div className="text-end text-muted small mt-1">
                                    {missingFeatures.length}/1000
                                </div>

                            </FormGroup>


                            {/* ADDITIONAL FEEDBACK */}

                            <FormGroup className="mb-3">

                                <Label className="small fw-semibold text-dark">
                                    Share any other thoughts, bugs, or feature
                                    requests here:
                                </Label>

                                <Input
                                    type="textarea"
                                    rows="4"
                                    placeholder="Your feedback helps us improve"
                                    value={otherFeedback}
                                    maxLength={2000}
                                    onChange={(e) =>
                                        setOtherFeedback(e.target.value)
                                    }
                                    className="form-control"
                                />

                                <div className="text-end text-muted small mt-1">
                                    {otherFeedback.length}/2000
                                </div>

                            </FormGroup>

                        </PerfectScrollbar>


                        {/* MODAL FOOTER */}

                        <div className="d-flex justify-content-end align-items-center gap-3 pt-3">

                            <Button
                                color="link"
                                className="text-primary text-decoration-none p-0 small"
                                onClick={toggleModal}
                                type="button"
                                disabled={submitting}
                            >
                                Cancel
                            </Button>

                            <Button
                                color="secondary"
                                outline
                                size="sm"
                                type="submit"
                                disabled={!rating || submitting}
                            >
                                {submitting ? "Submitting..." : "Submit"}
                            </Button>

                        </div>

                    </form>

                </ModalBody>

            </Modal>

        </>
    );
};

export default ZozoKartFeedback;
