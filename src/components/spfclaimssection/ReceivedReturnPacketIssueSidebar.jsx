
import React, { useRef, useState } from "react";
import {
  Offcanvas,
  OffcanvasHeader,
  OffcanvasBody,
  Button,
  Card,
  CardBody,
  Row,
  Col,
  FormGroup,
  Label,
  Input,
  Badge,
  Alert,
} from "reactstrap";

import Select from "react-select";
import PerfectScrollbar from "react-perfect-scrollbar";

import {
  FiX,
  FiSearch,
  FiTruck,
  FiRotateCcw,
  FiPackage,
  FiUploadCloud,
  FiFile,
  FiImage,
  FiTrash2,
  FiPlus,
  FiMinus,
  FiArrowLeft,
  FiCheckCircle,
} from "react-icons/fi";

const ReceivedReturnPacketIssueSidebar = ({ isOpen, toggle }) => {
  const [step, setStep] = useState(1);

  const [search, setSearch] = useState("437399692829310100");
  const [packetFound, setPacketFound] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(1);

  const [shippingLabel, setShippingLabel] = useState(null);
  const [evidenceFiles, setEvidenceFiles] = useState([]);

  const [issueArea, setIssueArea] = useState(null);
  const [issueType, setIssueType] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [description, setDescription] = useState("");

  const [submitted, setSubmitted] = useState(false);

  const shippingInputRef = useRef(null);
  const evidenceInputRef = useRef(null);

  const returnPacket = {
    trackingId: "FMPRO894520554",
    deliveredDate: "7th May 2026",
    orderId: "OD437399692829310100",
    itemId: "437399692829310100",
    product: "vkat Alloy Crystal Gold-plated Kada",
    quantity: 1,
    eligible: "1/1 Eligible",
  };

  const issueAreaOptions = [
    { value: "Main Product", label: "Main Product" },
    { value: "Combo Product", label: "Combo Product" },
    { value: "Accessories", label: "Accessories" },
    { value: "Packaging", label: "Packaging" },
  ];

  const issueTypeOptions = [
    { value: "I received a fake Product", label: "I received a fake Product" },
    { value: "Product Damaged", label: "Product Damaged" },
    { value: "Wrong Product Received", label: "Wrong Product Received" },
    { value: "Missing Product", label: "Missing Product" },
    { value: "Missing Accessories", label: "Missing Accessories" },
    { value: "Quantity Mismatch", label: "Quantity Mismatch" },
    { value: "Other Issue", label: "Other Issue" },
  ];

  const selectStyles = {
    control: (base, state) => ({
      ...base,
      minHeight: 38,
      height: 38,
      borderRadius: 7,
      borderColor: state.isFocused ? "#86b7fe" : "#dee2e6",
      boxShadow: state.isFocused ? "0 0 0 3px rgba(13,110,253,.12)" : "none",
      fontSize: 13,
      "&:hover": {
        borderColor: "#86b7fe",
      },
    }),
    valueContainer: (base) => ({
      ...base,
      padding: "0 10px",
    }),
    indicatorsContainer: (base) => ({
      ...base,
      height: 36,
    }),
    option: (base, state) => ({
      ...base,
      fontSize: 13,
      backgroundColor: state.isSelected
        ? "#0d6efd"
        : state.isFocused
        ? "#f1f5f9"
        : "#fff",
    }),
    menu: (base) => ({
      ...base,
      zIndex: 1056,
    }),
    placeholder: (base) => ({
      ...base,
      color: "#6c757d",
    }),
  };

  const uploadBoxStyle = {
    border: "1px dashed #ced4da",
    borderRadius: 9,
    background: "#fafafa",
    minHeight: 165,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    cursor: "pointer",
    padding: 20,
    textAlign: "center",
  };

  const handleSearch = () => {
    const value = search.trim().toLowerCase();

    const isFound = [
      returnPacket.trackingId,
      returnPacket.orderId,
      returnPacket.itemId,
    ].some((item) => item.toLowerCase().includes(value));

    setPacketFound(Boolean(value) && isFound);
    setSelectedProduct(1);
  };

  const handleShippingUpload = (files) => {
    if (files && files.length > 0) {
      setShippingLabel(files[0]);
    }
  };

  const handleEvidenceUpload = (files) => {
    if (!files || files.length === 0) return;

    const selectedFiles = Array.from(files).filter((file) =>
      file.type.startsWith("image/")
    );

    const availableSlots = Math.max(0, 10 - evidenceFiles.length);
    const newFiles = selectedFiles.slice(0, availableSlots).map((file) => ({
      id: `${file.name}-${file.lastModified}-${Math.random()}`,
      file,
      preview: URL.createObjectURL(file),
    }));

    setEvidenceFiles((prev) => [...prev, ...newFiles]);
  };

  const removeEvidence = (id) => {
    setEvidenceFiles((prev) => {
      const fileToRemove = prev.find((item) => item.id === id);

      if (fileToRemove) {
        URL.revokeObjectURL(fileToRemove.preview);
      }

      return prev.filter((item) => item.id !== id);
    });
  };

  const handleQuantity = (value) => {
    setQuantity((prev) => Math.max(1, Math.min(returnPacket.quantity, prev + value)));
  };

  const handleBack = () => {
    setStep(1);
  };

  const handleProceed = () => {
    if (!selectedProduct) return;
    setStep(2);
  };

  const handleSubmit = () => {
    if (
      !shippingLabel ||
      !issueArea ||
      !issueType ||
      !description.trim() ||
      evidenceFiles.length < 3
    ) {
      return;
    }

    const claimData = {
      trackingId: returnPacket.trackingId,
      orderId: returnPacket.orderId,
      itemId: returnPacket.itemId,
      product: returnPacket.product,
      shippingLabel,
      issueArea: issueArea.value,
      issueType: issueType.value,
      quantity,
      description,
      evidence: evidenceFiles.map((item) => item.file),
    };

    console.log("SPF Claim Submitted:", claimData);

    setSubmitted(true);
  };

  const resetForm = () => {
    evidenceFiles.forEach((item) => URL.revokeObjectURL(item.preview));

    setStep(1);
    setSearch("437399692829310100");
    setPacketFound(true);
    setSelectedProduct(1);
    setShippingLabel(null);
    setEvidenceFiles([]);
    setIssueArea(null);
    setIssueType(null);
    setQuantity(1);
    setDescription("");
    setSubmitted(false);
  };

  const handleClose = () => {
    resetForm();
    toggle();
  };

  const canSubmit =
    shippingLabel &&
    issueArea &&
    issueType &&
    description.trim().length > 0 &&
    evidenceFiles.length >= 3;

  const UploadBox = ({
    title,
    subtitle,
    inputRef,
    onUpload,
    accept,
    multiple = false,
    children,
  }) => {
    const [dragging, setDragging] = useState(false);

    return (
      <div
        style={{
          ...uploadBoxStyle,
          borderColor: dragging ? "#0d6efd" : "#dee2e6",
          background: dragging ? "#f0f6ff" : "#fafafa",
        }}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          onUpload(e.dataTransfer.files);
        }}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          hidden
          onChange={(e) => {
            onUpload(e.target.files);
            e.target.value = "";
          }}
        />

        {children || (
          <>
            <div
              className="d-flex align-items-center justify-content-center bg-white rounded-3 mb-3"
              style={{ width: 65, height: 65 }}
            >
              <FiFile size={25} className="text-secondary" />
            </div>

            <div className="small text-secondary mb-3">
              {title || "Drag and drop file here, or"}
            </div>

            <Button
              color="primary"
              outline
              size="sm"
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                inputRef.current?.click();
              }}
            >
              <FiUploadCloud className="me-2" />
              Upload from system
            </Button>

            {subtitle && (
              <small className="text-muted mt-2">{subtitle}</small>
            )}
          </>
        )}
      </div>
    );
  };

  return (
    <Offcanvas
      isOpen={isOpen}
      toggle={handleClose}
      direction="end"
      backdrop
      scrollable={false}
      style={{
        width: "min(480px, 100vw)",
        maxWidth: "100%",
        zIndex: 1055,
      }}
    >
      <OffcanvasHeader
        className="border-bottom py-3"
        close={
          <button
            type="button"
            className="btn p-0 border-0 bg-transparent text-dark"
            onClick={handleClose}
          >
            <FiX size={22} />
          </button>
        }
      >
        <h6 className="fw-semibold mb-0">Raise New SPF Claim</h6>
      </OffcanvasHeader>

      <OffcanvasBody className="p-0 d-flex flex-column">
        <PerfectScrollbar
          options={{
            suppressScrollX: true,
            wheelPropagation: false,
          }}
          style={{
            height: "100%",
            position: "relative",
          }}
        >
          <div className="p-3">

            {submitted ? (
              <div className="text-center py-5">
                <FiCheckCircle size={55} className="text-success mb-3" />

                <h5 className="fw-semibold">Claim Submitted Successfully!</h5>

                <p className="text-muted small">
                  Your SPF claim has been submitted for review.
                </p>

                <div className="bg-light rounded p-3 mb-3 text-start">
                  <small className="text-muted d-block">Tracking ID</small>
                  <strong>{returnPacket.trackingId}</strong>
                  <hr />
                  <small className="text-muted d-block">Order ID</small>
                  <strong>{returnPacket.orderId}</strong>
                </div>

                <Button color="primary" onClick={handleClose}>
                  Close
                </Button>
              </div>
            ) : (
              <>
                {step === 1 && (
                  <>
                    <FormGroup className="mb-3">
                      <Label className="small fw-medium">
                        Find Return with Tracking ID / Order ID / Item ID
                      </Label>

                      <div className="input-group">
                        <Input
                          value={search}
                          onChange={(e) => setSearch(e.target.value)}
                          placeholder="Enter Tracking ID / Order ID / Item ID"
                          onKeyDown={(e) => {
                            if (e.key === "Enter") handleSearch();
                          }}
                          style={{ fontSize: 13 }}
                        />

                        <Button
                          color="light"
                          className="border"
                          onClick={() => setSearch("")}
                          type="button"
                        >
                          <FiX />
                        </Button>

                        <Button
                          color="light"
                          className="border"
                          onClick={handleSearch}
                          type="button"
                        >
                          <FiSearch />
                        </Button>
                      </div>
                    </FormGroup>

                    {packetFound ? (
                      <>
                        <p className="small text-muted mb-2">
                          1 Return Packet Found
                        </p>

                        <Card className="rounded-4 shadow-none">
                          <CardBody className="p-3">

                            <div className="d-flex align-items-center gap-2 mb-2">
                              <FiTruck className="text-secondary flex-shrink-0" />
                              <div className="small">
                                Tracking ID:{" "}
                                <strong>{returnPacket.trackingId}</strong>
                              </div>
                            </div>

                            <div className="d-flex align-items-center gap-2 mb-2">
                              <FiRotateCcw className="text-secondary flex-shrink-0" />
                              <div className="small">
                                Return Delivered On:{" "}
                                <strong>{returnPacket.deliveredDate}</strong>
                              </div>
                            </div>

                            <div className="d-flex align-items-center gap-2">
                              <FiPackage className="text-secondary flex-shrink-0" />
                              <div className="small">
                                Order ID:{" "}
                                <strong>{returnPacket.orderId}</strong>
                              </div>
                            </div>

                            <hr />

                            <div className="fw-semibold small mb-2">
                              Select an affected product
                            </div>

                            <div
                              className="d-flex align-items-center gap-2 rounded-3 p-2"
                              style={{ background: "#f8f9fa" }}
                            >
                              <Input
                                type="radio"
                                checked={selectedProduct === 1}
                                onChange={() => setSelectedProduct(1)}
                                className="mt-0 flex-shrink-0"
                                style={{ width: 15, height: 15 }}
                              />

                              <div
                                className="d-flex align-items-center justify-content-center rounded bg-white flex-shrink-0"
                                style={{ width: 45, height: 45 }}
                              >
                                <FiPackage size={25} className="text-warning" />
                              </div>

                              <div className="flex-grow-1 overflow-hidden">
                                <div className="small fw-semibold text-truncate">
                                  {returnPacket.product}
                                </div>

                                <small className="text-muted">
                                  Item ID: {returnPacket.itemId}
                                </small>
                              </div>

                              <Badge color="success" pill className="bg-success-subtle text-success flex-shrink-0">
                                {returnPacket.eligible}
                              </Badge>
                            </div>

                            <Button
                              color="primary"
                              className="mt-3 fw-semibold"
                              onClick={handleProceed}
                              disabled={!selectedProduct}
                            >
                              Proceed to Raise Claim
                            </Button>
                          </CardBody>
                        </Card>
                      </>
                    ) : (
                      <Alert color="warning" className="small">
                        No return packet found. Please check your Tracking ID,
                        Order ID or Item ID.
                      </Alert>
                    )}
                  </>
                )}

                {step === 2 && (
                  <>
                    {/* Selected Product */}

                    <Card className="rounded-4 shadow-none mb-3">
                      <CardBody className="p-2">
                        <div className="d-flex align-items-center gap-2">
                          <div
                            className="d-flex align-items-center justify-content-center rounded bg-light flex-shrink-0"
                            style={{ width: 42, height: 42 }}
                          >
                            <FiPackage size={24} className="text-warning" />
                          </div>

                          <div className="flex-grow-1 overflow-hidden">
                            <div className="small fw-semibold text-truncate">
                              {returnPacket.product}
                            </div>
                            <small className="text-muted">
                              Item ID: {returnPacket.itemId}
                            </small>
                          </div>

                          <Badge color="success" className="bg-success-subtle text-success">
                            {returnPacket.eligible}
                          </Badge>
                        </div>
                      </CardBody>
                    </Card>

                    {/* Shipping Label */}

                    <div className="mb-4">
                      <h6 className="fw-semibold mb-1">Upload Shipping Label</h6>

                      <small className="text-muted">
                        Drag and drop label photo here, or upload from your system.
                      </small>

                      <div className="mt-2">
                        {shippingLabel ? (
                          <div className="border rounded-3 p-3 d-flex align-items-center gap-2">
                            <FiFile size={25} className="text-primary" />

                            <div className="flex-grow-1 overflow-hidden">
                              <div className="small fw-semibold text-truncate">
                                {shippingLabel.name}
                              </div>
                              <small className="text-muted">
                                {(shippingLabel.size / 1024).toFixed(1)} KB
                              </small>
                            </div>

                            <Button
                              color="light"
                              size="sm"
                              onClick={() => setShippingLabel(null)}
                            >
                              <FiTrash2 className="text-danger" />
                            </Button>
                          </div>
                        ) : (
                          <UploadBox
                            inputRef={shippingInputRef}
                            onUpload={handleShippingUpload}
                            accept="image/*,.pdf"
                            title="Drag and drop label photo here, or"
                          />
                        )}
                      </div>
                    </div>

                    {/* Claim Details */}

                    <div className="mb-4">
                      <h6 className="fw-semibold mb-3">Claim Details</h6>

                      <FormGroup className="mb-3">
                        <Label className="small fw-medium mb-1">
                          Issue Area of Affected Item
                        </Label>

                        <Select
                          options={issueAreaOptions}
                          value={issueArea}
                          onChange={setIssueArea}
                          styles={selectStyles}
                          placeholder="Main Product, Combo Product, etc."
                          isClearable
                        />
                      </FormGroup>

                      <Row className="g-2 align-items-end">
                        <Col xs="7">
                          <FormGroup className="mb-3">
                            <Label className="small fw-medium mb-1">
                              Issue Type
                            </Label>

                            <Select
                              options={issueTypeOptions}
                              value={issueType}
                              onChange={setIssueType}
                              styles={selectStyles}
                              placeholder="What is wrong with the item(s)"
                              isClearable
                            />
                          </FormGroup>
                        </Col>

                        <Col xs="5">
                          <FormGroup className="mb-3">
                            <Label className="small fw-medium mb-1">
                              Quantity Affected
                            </Label>

                            <div className="d-flex align-items-center gap-1">
                              <Button
                                color="light"
                                className="border"
                                size="sm"
                                style={{ height: 36, width: 36 }}
                                onClick={() => handleQuantity(-1)}
                                disabled={quantity <= 1}
                              >
                                <FiMinus size={13} />
                              </Button>

                              <Input
                                type="number"
                                value={quantity}
                                readOnly
                                className="text-center"
                                style={{ height: 36, minWidth: 0, fontSize: 13 }}
                              />

                              <Button
                                color="light"
                                className="border"
                                size="sm"
                                style={{ height: 36, width: 36 }}
                                onClick={() => handleQuantity(1)}
                                disabled={quantity >= returnPacket.quantity}
                              >
                                <FiPlus size={13} />
                              </Button>
                            </div>
                          </FormGroup>
                        </Col>
                      </Row>

                      <FormGroup className="mb-4">
                        <Label className="small fw-medium mb-1">
                          Issue Description
                        </Label>

                        <Input
                          type="textarea"
                          rows="4"
                          value={description}
                          onChange={(e) => setDescription(e.target.value)}
                          placeholder={
                            "Describe the specific issue:\n" +
                            "• What damage or defect did you observe?\n" +
                            "• How does it differ from the original shipped item?\n" +
                            "• Any other relevant details?"
                          }
                          style={{
                            fontSize: 13,
                            resize: "vertical",
                          }}
                        />
                      </FormGroup>
                    </div>

                    {/* Evidence of Issue */}

                    <div className="mb-3">
                      <h6 className="fw-semibold mb-1">
                        Evidence of Issue
                      </h6>

                      <small className="text-muted">
                        Add minimum 3 photos of the affected item(s)
                      </small>

                      <div className="mt-3">
                        <div className="d-flex flex-wrap gap-2 mb-3">
                          {evidenceFiles.map((item) => (
                            <div
                              key={item.id}
                              className="position-relative border rounded-3 overflow-hidden"
                              style={{ width: 75, height: 75 }}
                            >
                              <img
                                src={item.preview}
                                alt="Issue evidence"
                                className="w-100 h-100"
                                style={{ objectFit: "cover" }}
                              />

                              <Button
                                color="light"
                                size="sm"
                                className="position-absolute top-0 end-0 p-0 rounded-circle shadow-sm"
                                style={{ width: 23, height: 23 }}
                                onClick={() => removeEvidence(item.id)}
                              >
                                <FiX size={14} />
                              </Button>
                            </div>
                          ))}

                          {Array.from({
                            length: Math.max(0, 5 - evidenceFiles.length),
                          }).map((_, index) => (
                            <div
                              key={`placeholder-${index}`}
                              className="border rounded-3 d-flex align-items-center justify-content-center bg-light"
                              style={{ width: 75, height: 75 }}
                            >
                              <FiFile size={23} className="text-secondary opacity-50" />
                            </div>
                          ))}
                        </div>

                        <UploadBox
                          inputRef={evidenceInputRef}
                          onUpload={handleEvidenceUpload}
                          accept="image/*"
                          multiple
                          title="Drag and drop evidence photos here, or"
                          subtitle="Minimum 3 photos required. Maximum 10 photos."
                        />

                        <div className="d-flex justify-content-between mt-2">
                          <small className="text-muted">
                            {evidenceFiles.length}/10 Photos Uploaded
                          </small>

                          <small
                            className={
                              evidenceFiles.length >= 3
                                ? "text-success"
                                : "text-danger"
                            }
                          >
                            {evidenceFiles.length >= 3
                              ? "Minimum requirement completed"
                              : `${3 - evidenceFiles.length} more photo(s) required`}
                          </small>
                        </div>
                      </div>
                    </div>

                    {/* Footer Actions */}

                    <div className="d-flex justify-content-between gap-2 border-top pt-3 mt-4 mb-2">
                      <Button
                        color="light"
                        className="border fw-medium"
                        onClick={handleBack}
                      >
                        <FiArrowLeft className="me-1" />
                        Back
                      </Button>

                      <Button
                        color="primary"
                        className="fw-semibold"
                        onClick={handleSubmit}
                        disabled={!canSubmit}
                      >
                        Submit Claim
                      </Button>
                    </div>

                    {!canSubmit && (
                      <small className="text-muted d-block text-end mb-2">
                        Complete all required fields and upload at least 3
                        evidence photos to submit.
                      </small>
                    )}
                  </>
                )}
              </>
            )}
          </div>
        </PerfectScrollbar>
      </OffcanvasBody>
    </Offcanvas>
  );
};

export default ReceivedReturnPacketIssueSidebar;
