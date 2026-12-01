import React, { useState } from "react";
import DataTable from "react-data-table-component";
import { CSVLink } from "react-csv";
import {
  Card,
  CardBody,
  Col,
  Row
} from "reactstrap";
import { RiArrowDropDownLine } from "react-icons/ri";
import { FaQrcode, FaFileInvoice, FaShippingFast, FaCheck } from "react-icons/fa";
import QRCode from "qrcode";
import { Document, PDFDownloadLink } from "@react-pdf/renderer";
import InvoicePdf from "./InvoicePdf";
import { UpdateVendorOrderStatus } from "../../api/vendorOrderAPI";
import { useDispatch } from "react-redux";
import OrderFilter from "./OrderFilter";
import { FiCopy } from "react-icons/fi";
import { Link } from "react-router-dom";
import ProImg from "../../assets/images/seller/pro-1.jpg";
import OrderDetailsModal from "./OrderDetailsModal";


// ✅ Keep same structure
const allColumns = (generateQr, downloadQR, handleStatusUpdate) => [
  {
    name: "S.No.",
    cell: (row, index) => index + 1,
    width: "80px"
  },

  {
    name: "Order ID",
    sortable: true,
    cell: (row) => (
      <div className="d-flex align-items-center gap-2">
        <Link
          to="#"
           onClick={(e) => {
                        e.preventDefault();
                        onViewOrder();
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
      <Link to="/" className="text-decoration-none text-dark">
        <div className="d-flex align-items-center gap-2 py-1">
          <span
            className="bg-light p-1 text-center rounded-1"
            style={{
              width: "50px",
              height: "30px"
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
              objectFit: "contain"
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
                lineHeight: "18px"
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
    )
  },

  { name: "Amount", selector: row => row.amount, sortable: true, right: true },

  {
    name: "Dispatch By Date",
    selector: row => row.dispatchDate,
    sortable: true
  },

  { name: "Status", selector: row => row.status, sortable: true },

  // ✅ QR Download
  {
    name: "QR",
    cell: (row) => (
      <button
        className="btn btn-sm btn-success"
        onClick={() => downloadQR(row)}
      >
        <FaQrcode /> QR
      </button>
    )
  },

  // ✅ Invoice
  {
    name: "Invoice",
    cell: (row) => {
      const [qr, setQr] = React.useState(null);

      React.useEffect(() => {
        generateQr(row.orderUniqueId).then(setQr);
      }, [row.orderUniqueId]);
      console.log(row);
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
    }
  },

  // ✅ Mark RTD
  {
    name: "Action",
    cell: (row) => (
      <div className="d-flex justify-content-end">
        <button
          className="btn btn-sm btn-primary"
          onClick={() => handleStatusUpdate(row.id, "Pending Labels")}
        >
          <FaCheck />Mark RTD
        </button>
        <button
          className="btn btn-sm btn-danger"
          onClick={() => handleStatusUpdate(row.id, "Cancelled")}
        >
          <FaCheck />Mark Cancelled
        </button>
      </div>
    )
  }
];

const presets = {
  "Default View": [
    "Order ID",
    "Product Information",
    "Amount",
    "Status",
    "QR",
    "Invoice",
    "Action"
  ]
};

const ToAcceptList = ({ orders, fetchOrders, ALL_ALLOWED_STATUSES }) => {
  const dispatch = useDispatch();

  const [visibleColumns, setVisibleColumns] = useState(presets["Default View"]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [sortDropdownOpen, setSortDropdownOpen] = useState(false);
  const [filterText, setFilterText] = useState("");
  const [selectedRows, setSelectedRows] = useState([]);
  const [sortConfig, setSortConfig] = useState({
    field: "orderId",
    order: "desc"
  });



   // Order Details Modal State
      const [orderModal, setOrderModal] = useState(false);
  
      // Open Order Details Modal
      const handleViewOrder = () => {
          setOrderModal(true);
      };
  
      // Close Order Details Modal
      const toggleOrderModal = () => {
          setOrderModal(false);
      };

  // ================= HELPERS =================

  const generateQr = async (value) => {
    return await QRCode.toDataURL(value);
  };

  const downloadQR = async (row) => {
    const qr = await generateQr(
      JSON.stringify({
        orderUniqueId:
          row.orderUniqueId,
        subOrderUniqueId:
          row.subOrderUniqueId,
        skuNo: row.skuNo,
      })
    );

    const link = document.createElement("a");
    link.href = qr;
    link.download = `${row.orderUniqueId}_qr.png`;
    link.click();
  };

  const handleStatusUpdate = async (id, status) => {
    dispatch({ type: "loader", loader: true });

    try {
      const res = await UpdateVendorOrderStatus({
        id,
        status
      });

      if (res.success) {
        fetchOrders({
          orderStatus: ALL_ALLOWED_STATUSES
        });
      }
    } finally {
      dispatch({ type: "loader", loader: false });
    }
  };

  const handleBulkStatus = async (status) => {
    if (!selectedRows.length) return;

    dispatch({ type: "loader", loader: true });

    try {
      await Promise.all(
        selectedRows.map(row =>
          UpdateVendorOrderStatus({
            id: row.id,
            status
          })
        )
      );

      fetchOrders({
        orderStatus: ALL_ALLOWED_STATUSES
      });
      setSelectedRows([]); // clear selection after update
    } finally {
      dispatch({ type: "loader", loader: false });
    }
  };

  // ================= FILTER + SORT =================

  const filteredData = orders
    .filter(item =>
      Object.values(item).some(val =>
        val?.toString().toLowerCase().includes(filterText.toLowerCase())
      )
    )
    .sort((a, b) => {
      const field = sortConfig.field;
      const valA = a[field];
      const valB = b[field];

      if (sortConfig.order === "desc") return valA < valB ? 1 : -1;
      return valA > valB ? 1 : -1;
    });

  const toggleColumn = (colName) => {
    setVisibleColumns(prev =>
      prev.includes(colName)
        ? prev.filter(c => c !== colName)
        : [...prev, colName]
    );
  };

  const handleSortSelect = (field, order = "desc") => {
    setSortConfig({ field, order });
    setSortDropdownOpen(false);
  };

  const columnsToShow = allColumns(
    generateQr,
    downloadQR,
    handleStatusUpdate
  ).filter(col => visibleColumns.includes(col.name));

  const handleRowSelected = (state) => {
    setSelectedRows(state.selectedRows);
  };

  // ================= UI =================

  return (

    <div>
      <Row className="mt-2">
        <Col md="12">
          <OrderFilter />
        </Col>
        <Col md="12">
          <div className="d-flex justify-content-end">

            {/* Columns */}
            <div className="position-relative me-2">

              <button
                className="btn btn-warning btn-sm me-2"
                disabled={!selectedRows.length}
                onClick={handleBulkStatus("Pending Labels")}
              >
                <FaCheck /> Bulk Mark Accepted ({selectedRows.length})
              </button>
              <button
                className="btn btn-danger btn-sm me-2"
                disabled={!selectedRows.length}
                onClick={handleBulkStatus("Cancelled")}
              >
                <FaCheck /> Bulk Mark Cancelled ({selectedRows.length})
              </button>
              <button
                className="btn btn-primary btn-sm"
                onClick={() => setDropdownOpen(!dropdownOpen)}
              >
                Customize Columns <RiArrowDropDownLine size={20} />
              </button>

              {dropdownOpen && (
                <div className="position-absolute bg-white border p-2 shadow" style={{
                  maxHeight: "250px",
                  overflowY: "auto",
                  zIndex: 1000
                }}>
                  {presets["Default View"].map(col => (
                    <label key={col}>
                      <input
                        type="checkbox"
                        checked={visibleColumns.includes(col)}
                        onChange={() => toggleColumn(col)}
                      />
                      {col}
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* CSV */}
            <CSVLink
              data={selectedRows.length ? selectedRows : filteredData}
              filename="pending_rtd.csv"
              className="btn btn-success btn-sm"
            >
              Export CSV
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

      {/* Order Details Modal */}
      <OrderDetailsModal
        isOpen={orderModal}
        toggle={toggleOrderModal}
      />

    </div>

  );
};

export default ToAcceptList;