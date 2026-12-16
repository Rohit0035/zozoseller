
import React, { useRef, useState } from "react";

import {
    Modal,
    ModalHeader,
    ModalBody,
    ModalFooter,
    Button,
    Input,
    Alert,
} from "reactstrap";

import {
    FiX,
    FiPaperclip,
    FiInfo,
    FiTrash2,
    FiFile,
} from "react-icons/fi";

const ReopenTicketModal = ({
    isOpen,
    toggle,
    onReopen,
    onNewTicket,
}) => {
    const [description, setDescription] = useState("");
    const [attachments, setAttachments] = useState([]);

    const fileInputRef = useRef(null);

    const maxCharacters = 4000;

    const allowedExtensions = [
        "doc",
        "docx",
        "csv",
        "xls",
        "xlsx",
        "pdf",
        "jpg",
        "jpeg",
        "png",
        "bmp",
    ];

    const handleFiles = (files) => {
        const selectedFiles = Array.from(files);

        const validFiles = selectedFiles.filter((file) => {
            const extension = file.name.split(".").pop().toLowerCase();
            return allowedExtensions.includes(extension);
        });

        setAttachments((prev) => [...prev, ...validFiles]);
    };

    const removeFile = (index) => {
        setAttachments((prev) => prev.filter((_, i) => i !== index));
    };

    const handleReopen = () => {
        if (!description.trim()) return;

        const reopenData = {
            description,
            attachments,
        };

        if (onReopen) {
            onReopen(reopenData);
        } else {
            console.log("Reopen Ticket:", reopenData);
        }

        setDescription("");
        setAttachments([]);
        toggle();
    };

    const handleClose = () => {
        setDescription("");
        setAttachments([]);
        toggle();
    };

    return (
        <Modal
            isOpen={isOpen}
            toggle={handleClose}
            centered
            backdrop="static"
            size="lg"
            contentClassName="rounded-0"
        >
            <ModalHeader
                className="py-2 px-3 border-bottom"
                close={
                    <button
                        type="button"
                        className="btn p-0 border-0 bg-transparent text-dark"
                        onClick={handleClose}
                    >
                        <FiX size={17} />
                    </button>
                }
            >
                <span className="fw-normal" style={{ fontSize: 14 }}>
                    Reopen same ticket
                </span>
            </ModalHeader>

            <ModalBody className="px-3 py-3">

                {/* Information Alert */}

                <Alert
                    color="warning"
                    className="rounded-0 border-0 py-2 px-3 mb-2"
                    style={{ backgroundColor: "#fff9e5", fontSize: 12 }}
                >
                    <FiInfo size={12} className="me-1 text-dark" />

                    <button
                        type="button"
                        className="btn btn-link p-0 text-primary text-decoration-none"
                        style={{ fontSize: 12 }}
                        onClick={() => {
                            if (onNewTicket) onNewTicket();
                        }}
                    >
                        Click here to raise a new ticket
                    </button>

                    {" "}if you have the same issue with any other orders, listings etc.
                </Alert>

                {/* Character Count */}

                <div className="text-end mb-1">
                    <small className="text-muted" style={{ fontSize: 12 }}>
                        max 4000 characters
                    </small>
                </div>

                {/* Description */}

                <Input
                    type="textarea"
                    rows="6"
                    maxLength={maxCharacters}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="What more can we do to help with this issue?"
                    className="rounded-0"
                    style={{
                        minHeight: 135,
                        resize: "vertical",
                        fontSize: 13,
                    }}
                />

                {/* Upload Attachments */}

                <div className="border border-top-0 px-2 py-1 bg-light">

                    <input
                        ref={fileInputRef}
                        type="file"
                        hidden
                        multiple
                        accept=".doc,.docx,.csv,.xls,.xlsx,.pdf,.jpg,.jpeg,.png,.bmp"
                        onChange={(e) => {
                            handleFiles(e.target.files);
                            e.target.value = "";
                        }}
                    />

                    <button
                        type="button"
                        className="btn btn-link p-0 text-primary text-decoration-none"
                        style={{ fontSize: 12 }}
                        onClick={() => fileInputRef.current?.click()}
                    >
                        <FiPaperclip size={13} />
                        {" "}Upload Attachments
                    </button>

                </div>

                {/* Selected Files */}

                {attachments.length > 0 && (
                    <div className="mt-2">

                        {attachments.map((file, index) => (
                            <div
                                key={`${file.name}-${index}`}
                                className="d-flex align-items-center justify-content-between border rounded-1 p-2 mb-1"
                            >
                                <div className="d-flex align-items-center gap-2 overflow-hidden">
                                    <FiFile className="text-secondary flex-shrink-0" />

                                    <small className="text-truncate">
                                        {file.name}
                                    </small>
                                </div>

                                <button
                                    type="button"
                                    className="btn btn-sm text-danger"
                                    onClick={() => removeFile(index)}
                                >
                                    <FiTrash2 size={14} />
                                </button>
                            </div>
                        ))}

                    </div>
                )}

                {/* Supported Formats */}

                <div className="small text-muted mt-2">
                    .doc,.docx,.csv,.xls,.xlsx,.pdf,.jpg,.png,.bmp
                </div>

            </ModalBody>

            {/* Footer */}

            <ModalFooter className="border-top py-2 px-3">

                <Button
                    color="primary"
                    size="sm"
                    className="px-4"
                    onClick={handleReopen}
                    disabled={!description.trim()}
                >
                    Reopen
                </Button>

                <Button
                    color="primary"
                    outline
                    size="sm"
                    className="px-4"
                    onClick={handleClose}
                >
                    Cancel
                </Button>

            </ModalFooter>

        </Modal>
    );
};

export default ReopenTicketModal;
