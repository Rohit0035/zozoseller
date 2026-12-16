
import React from "react";
import DataTable from "react-data-table-component";
import { Button } from "reactstrap";
import {
  FiEye,
  FiMessageSquare,
} from "react-icons/fi";

const ClaimsTable = ({ activeTab, data }) => {
  const nfebColumns = [
    {
      name: "Claim ID",
      selector: (row) => row.claimId || "-",
      sortable: true,
      minWidth: "120px",
    },
    {
      name: "Tracking ID",
      selector: (row) => row.trackingId || "-",
      sortable: true,
      minWidth: "150px",
    },
    {
      name: "Order ID & Item ID",
      cell: (row) => (
        <div>
          <div>{row.orderId || "-"}</div>
          <small className="text-muted">
            {row.itemId || "-"}
          </small>
        </div>
      ),
      minWidth: "170px",
    },
    {
      name: "Quantity Claimed & Product Details",
      cell: (row) => (
        <div className="d-flex align-items-center gap-2 py-2">
          <img
            src={row.productImage}
            alt=""
            width="45"
            height="45"
            className="rounded border"
          />

          <div>
            <div>{row.productName || "-"}</div>
            <small className="text-muted">
              Quantity: {row.quantity ?? 0}
            </small>
          </div>
        </div>
      ),
      minWidth: "280px",
    },
    {
      name: "Action",
      cell: (row) => (
        <div className="d-flex gap-2">
          <Button
            color="link"
            title="View Claim"
            onClick={() => alert(`View ${row.claimId}`)}
          >
            <FiEye size={18} />
          </Button>

          <Button
            color="link"
            title="Respond"
            onClick={() => alert(`Respond ${row.claimId}`)}
          >
            <FiMessageSquare size={18} />
          </Button>
        </div>
      ),
      minWidth: "110px",
    },
  ];

  const fbfColumns = [
    {
      name: "Product Details",
      cell: (row) => (
        <div className="d-flex align-items-center gap-2 py-2">
          <img
            src={row.productImage}
            alt=""
            width="48"
            height="48"
            className="rounded border"
          />

          <span>{row.productName || "-"}</span>
        </div>
      ),
      minWidth: "240px",
    },
    {
      name: "Claim ID",
      selector: (row) => row.claimId || "-",
      sortable: true,
      minWidth: "125px",
    },
    {
      name: "Order ID",
      selector: (row) => row.orderId || "-",
      sortable: true,
      minWidth: "140px",
    },
    {
      name: "Order Item ID",
      selector: (row) => row.orderItemId || "-",
      minWidth: "135px",
    },
    {
      name: "Settlement Price",
      selector: (row) => Number(row.settlementPrice || 0),
      cell: (row) =>
        `₹${Number(row.settlementPrice || 0).toFixed(2)}`,
      sortable: true,
      minWidth: "145px",
    },
    {
      name: "Approved Amount",
      selector: (row) => Number(row.approvedAmount || 0),
      cell: (row) =>
        `₹${Number(row.approvedAmount || 0).toFixed(2)}`,
      sortable: true,
      minWidth: "150px",
    },
    {
      name: "Created On",
      selector: (row) => row.createdOn || "-",
      sortable: true,
      minWidth: "125px",
    },
  ];

  const customStyles = {
    headCells: {
      style: {
        fontSize: "13px",
        fontWeight: "600",
        color: "#555",
        backgroundColor: "#fff",
      },
    },
    cells: {
      style: {
        fontSize: "13px",
      },
    },
    rows: {
      style: {
        minHeight: "70px",
      },
    },
  };

  const columns =
    activeTab === "nfeb" ? nfebColumns : fbfColumns;

  return (
    <DataTable
      key={`claims-table-${activeTab}`}
      columns={columns}
      data={Array.isArray(data) ? data : []}
      customStyles={customStyles}
      responsive
      pagination
      paginationPerPage={10}
      paginationRowsPerPageOptions={[10, 20, 50]}
      highlightOnHover
      persistTableHead
      noDataComponent={
        <div className="text-center py-5 w-100">
          <h6 className="mb-2">
            {activeTab === "fbf"
              ? "No auto-processed claims available"
              : "No requests available"}
          </h6>
        </div>
      }
    />
  );
};

export default ClaimsTable;
