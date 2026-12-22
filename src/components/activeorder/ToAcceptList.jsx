
import React, { useState, useEffect } from "react";
import DataTable from "react-data-table-component";
import { CSVLink } from "react-csv";
import {
  Card,
  CardBody,
  Col,
  Row,
  UncontrolledPopover,
  PopoverBody,
  Button,
} from "reactstrap";
import { RiArrowDropDownLine } from "react-icons/ri";
import {
  FaQrcode,
  FaFileInvoice,
  FaCheck,
} from "react-icons/fa";
import QRCode from "qrcode";
import { Document, PDFDownloadLink } from "@react-pdf/renderer";
import InvoicePdf from "./InvoicePdf";
import { UpdateVendorOrderStatus } from "../../api/vendorOrderAPI";
import { useDispatch } from "react-redux";
import { FiCopy } from "react-icons/fi";
import { Link } from "react-router-dom";
import ProImg from "../../assets/images/seller/pro-1.jpg";
import OrderDetailsModal from "./OrderDetailsModal";
import OrderListFilter from "./OrderListFilter";
import { BsThreeDotsVertical } from "react-icons/bs";

// Invoice component
const InvoiceDownloadCell = ({ row, generateQr }) => {
  const [qr, setQr] = useState(null);

  useEffect(() => {
    generateQr(row.orderUniqueId).then(setQr);
  }, [row.orderUniqueId, generateQr]);

  return (
    <PDFDownloadLink
      document={
        qr && (
          <Document>
            <InvoicePdf order={{ ...row.order, qr }} />
          </Document>
        )
      }
      fileName={`invoice_${row.orderUniqueId}.pdf`}
      className="btn btn-dark btn-sm"
    >
      <FaFileInvoice /> Invoice
    </PDFDownloadLink>
  );
};

// Table Columns
const allColumns = (
  generateQr,
  downloadQR,
  handleStatusUpdate,
  handleViewOrder
) => [
  {
    name: "S.No.",
    cell: (row, index) => index + 1,
    width: "80px",
  },
  {
    name: "Order ID",
    sortable: true,
    cell: (row) => (
      <div className="d-flex align-items-center gap-2">
        <Link
          to="/"
          onClick={(e) => {
            e.preventDefault();
            handleViewOrder();
          }}
          className="text-st text-decoration-none"
        >
          {row.orderUniqueId}
        </Link>

        <FiCopy
          size={12}
          className="text-gray-500 ms-2"
          style={{ cursor: "pointer" }}
          title="Copy Order ID"
          onClick={(e) => {
            e.stopPropagation();
            navigator.clipboard?.writeText(row.orderUniqueId);
          }}
        />
      </div>
    ),
  },
  {
    name: "Product Information",
    width: "300px",
    sortable: true,
    cell: (row) => (
      <>
        <Link to="#" onClick={handleViewOrder} className="text-decoration-none text-dark">
          <div className="d-flex align-items-center gap-2 py-1">
            <span
              className="bg-light p-1 text-center rounded-1"
              style={{
                width: "50px",
                height: "30px",
              }}
            >
              1
            </span>

            <img
              src={ProImg}
              alt="Product"
              style={{
                width: "45px",
                height: "45px",
                objectFit: "contain",
              }}
            />

            <div style={{ minWidth: 0 }}>
              <div
                style={{
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  lineHeight: "18px",
                }}
              >
                {row.productInfo}
              </div>

              <div
                className="small"
                style={{ whiteSpace: "nowrap" }}
              >
                SKU ID: {row.skuId} | FSN: {row.fsn}
              </div>
            </div>
          </div>
        </Link>
      </>
    ),
  },
  {
    name: "Amount",
    selector: (row) => row.amount,
    sortable: true,
    right: true,
  },
  {
    name: "Dispatch By Date",
    selector: (row) => row.dispatchDate,
    sortable: true,
  },
  {
    name: "Status",
    selector: (row) => row.status,
    sortable: true,
  },
  {
    name: "QR",
    cell: (row) => (
      <button
        className="btn btn-sm btn-success"
        onClick={() => downloadQR(row)}
      >
        <FaQrcode /> QR
      </button>
    ),
  },
  {
    name: "Invoice",
    cell: (row) => (
      <InvoiceDownloadCell
        row={row}
        generateQr={generateQr}
      />
    ),
  },
  {
    name: "Action",
    cell: (row) => (
      <div>
        <Button
          id={`order-action-${row.id}`}
          color="light"
          size="sm"
          className="border"
        >
          <BsThreeDotsVertical size={18} />
        </Button>

        <UncontrolledPopover
          trigger="legacy"
          placement="bottom-end"
          target={`order-action-${row.id}`}
        >
          <PopoverBody className="p-2">
            <div className="d-flex flex-column gap-2">
              <Button
                color="primary"
                size="sm"
                onClick={() =>
                  handleStatusUpdate(row.id, "Pending Labels")
                }
              >
                <FaCheck className="me-2" />
                Mark RTD
              </Button>

              <Button
                color="danger"
                size="sm"
                onClick={() =>
                  handleStatusUpdate(row.id, "Cancelled")
                }
              >
                <FaCheck className="me-2" />
                Mark Cancelled
              </Button>
            </div>
          </PopoverBody>
        </UncontrolledPopover>
      </div>
    ),
  },
];

const presets = {
  "Default View": [
    "Order ID",
    "Product Information",
    "Amount",
    "Status",
    "QR",
    "Invoice",
    "Action",
  ],
};

const ToAcceptList = ({
  orders,
  fetchOrders,
  ALL_ALLOWED_STATUSES,
}) => {
  const dispatch = useDispatch();

  const [visibleColumns, setVisibleColumns] = useState(
    presets["Default View"]
  );
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [filterText, setFilterText] = useState("");
  const [selectedRows, setSelectedRows] = useState([]);

  const [sortConfig, setSortConfig] = useState({
    field: "orderId",
    order: "desc",
  });

  // Modal State
  const [orderModal, setOrderModal] = useState(false);

  // Open modal with default data
  const handleViewOrder = () => {
    setOrderModal(true);
  };

  // Close modal
  const toggleOrderModal = () => {
    setOrderModal(false);
  };

  // Generate QR
  const generateQr = async (value) => {
    return await QRCode.toDataURL(value);
  };

  // Download QR
  const downloadQR = async (row) => {
    const qr = await generateQr(
      JSON.stringify({
        orderUniqueId: row.orderUniqueId,
        subOrderUniqueId: row.subOrderUniqueId,
        skuNo: row.skuNo,
      })
    );

    const link = document.createElement("a");
    link.href = qr;
    link.download = `${row.orderUniqueId}_qr.png`;
    link.click();
  };

  // Update Status
  const handleStatusUpdate = async (id, status) => {
    dispatch({ type: "loader", loader: true });

    try {
      const res = await UpdateVendorOrderStatus({
        id,
        status,
      });

      if (res.success) {
        fetchOrders({
          orderStatus: ALL_ALLOWED_STATUSES,
        });
      }
    } finally {
      dispatch({ type: "loader", loader: false });
    }
  };

  // Bulk Status Update
  const handleBulkStatus = async (status) => {
    if (!selectedRows.length) return;

    dispatch({ type: "loader", loader: true });

    try {
      await Promise.all(
        selectedRows.map((row) =>
          UpdateVendorOrderStatus({
            id: row.id,
            status,
          })
        )
      );

      fetchOrders({
        orderStatus: ALL_ALLOWED_STATUSES,
      });

      setSelectedRows([]);
    } finally {
      dispatch({ type: "loader", loader: false });
    }
  };

  // Filter and Sort
  const filteredData = (orders || [])
    .filter((item) =>
      Object.values(item).some((val) =>
        val
          ?.toString()
          .toLowerCase()
          .includes(filterText.toLowerCase())
      )
    )
    .sort((a, b) => {
      const field = sortConfig.field;
      const valA = a[field];
      const valB = b[field];

      if (sortConfig.order === "desc") {
        return valA < valB ? 1 : -1;
      }

      return valA > valB ? 1 : -1;
    });

  // Toggle Columns
  const toggleColumn = (colName) => {
    setVisibleColumns((prev) =>
      prev.includes(colName)
        ? prev.filter((c) => c !== colName)
        : [...prev, colName]
    );
  };

  // Table Columns
  const columnsToShow = allColumns(
    generateQr,
    downloadQR,
    handleStatusUpdate,
    handleViewOrder
  ).filter((col) => visibleColumns.includes(col.name));

  // Selected Rows
  const handleRowSelected = (state) => {
    setSelectedRows(state.selectedRows);
  };

  return (
    <div>
      <Row className="mt-2">
        <Col md="12">
          <OrderListFilter />
        </Col>

        <Col md="12">
          <div className="d-flex justify-content-end">
            <div className="position-relative me-2">
              <button
                className="btn btn-warning btn-sm me-2"
                disabled={!selectedRows.length}
                onClick={() =>
                  handleBulkStatus("Pending Labels")
                }
              >
                <FaCheck /> Bulk Mark Accepted (
                {selectedRows.length})
              </button>

              <button
                className="btn btn-danger btn-sm me-2"
                disabled={!selectedRows.length}
                onClick={() =>
                  handleBulkStatus("Cancelled")
                }
              >
                <FaCheck /> Bulk Mark Cancelled (
                {selectedRows.length})
              </button>

              <button
                className="btn btn-primary btn-sm"
                onClick={() =>
                  setDropdownOpen(!dropdownOpen)
                }
              >
                Customize Columns{" "}
                <RiArrowDropDownLine size={20} />
              </button>

              {dropdownOpen && (
                <div
                  className="position-absolute bg-white border p-2 shadow"
                  style={{
                    maxHeight: "250px",
                    overflowY: "auto",
                    zIndex: 1000,
                  }}
                >
                  {presets["Default View"].map((col) => (
                    <label
                      key={col}
                      className="d-block"
                    >
                      <input
                        type="checkbox"
                        className="me-2"
                        checked={visibleColumns.includes(col)}
                        onChange={() => toggleColumn(col)}
                      />
                      {col}
                    </label>
                  ))}
                </div>
              )}
            </div>

            <CSVLink
              data={
                selectedRows.length
                  ? selectedRows
                  : filteredData
              }
              filename="pending_rtd.csv"
              className="btn btn-warning text-white btn-sm"
            >
              Download
            </CSVLink>
          </div>
        </Col>
      </Row>

      <hr />

      <Card>
        <CardBody>
          <DataTable
            columns={columnsToShow}
            data={filteredData}
            pagination
            striped
            selectableRows
            onSelectedRowsChange={handleRowSelected}
            highlightOnHover
            responsive
          />
        </CardBody>
      </Card>

      {/* Default Order Details Modal */}
      <OrderDetailsModal
        isOpen={orderModal}
        toggle={toggleOrderModal}
      />
    </div>
  );
};

export default ToAcceptList;
