
import React, { useEffect, useState, useMemo } from 'react';
import DataTable from 'react-data-table-component';
import { CSVLink } from 'react-csv';
import {
    Breadcrumb,
    BreadcrumbItem,
    Card,
    CardBody,
    Col,
    Row,
    Badge,
    Button,
    Modal,
    ModalHeader,
    ModalBody,
    ModalFooter,
    Nav,
    NavItem,
    NavLink,
    TabContent,
    TabPane,
    UncontrolledPopover,
    PopoverHeader,
    PopoverBody,
} from 'reactstrap';

import Select from "react-select";
import ProImg from "../../assets/images/seller/pro-1.jpg";


import { RiArrowDropDownLine } from "react-icons/ri";
import {
    FaList,
    FaExclamationCircle,
    FaCheckCircle,
    FaEye,
    FaLightbulb,
    FaChevronRight
} from 'react-icons/fa';

import { useDispatch } from 'react-redux';

import { showToast } from '../../components/ToastifyNotification';
import {
    GetReturnRequests,
    UpdateStatus
} from '../../api/returnRequestAPI';
import { IMAGE_URL } from '../../utils/api-config';
import SuspiciousReturnAlert from '../../components/returnorder/SuspiciousReturnAlert';
import DateRangeFilter from '../../components/returnorder/DateRangeFilter';
import ReturnFilter from '../../components/returnorder/ReturnFilter';
import { Link } from 'react-router-dom';
import { FaArrowDown, FaEllipsis } from 'react-icons/fa6';
import ReturnDetailSidebar from '../../components/returnorder/ReturnDetailSidebar';
import InfoBar from './InfoBar';
import PODModal from './PODModal';
// import { FiLightbulb, FiChevronRight } from "react-icons/fi";



const options = [
    { value: "560026", label: "BANGALORE : 560026" },
    { value: "560001", label: "BANGALORE : 560001" },
    { value: "560034", label: "BANGALORE : 560034" },
    { value: "400001", label: "MUMBAI : 400001" },
];

const dateOptions = [
    { value: "2026-11-20", label: "20 Nov 2026" },
    { value: "2026-11-21", label: "21 Nov 2026" },
    { value: "2026-11-22", label: "22 Nov 2026" },
];

const vendorOptions = [
    { value: "vendor1", label: "Vendor 1" },
    { value: "vendor2", label: "Vendor 2" },
    { value: "vendor3", label: "Vendor 3" },
];

const handleDownloadPOD = (data) => {
    console.log("Selected Date:", data.date);
    console.log("Selected Vendor:", data.vendor);

    // Add your API download logic here
};

// ======================
// Helper Functions
// ======================

const formatDate = (dateString) => {
    if (!dateString) return 'N/A';

    const date = new Date(dateString);

    if (isNaN(date.getTime())) return 'N/A';

    return date.toLocaleDateString();
};

// ======================
// Component
// ======================

const ImportantForTodyTab = () => {

    const [podModalOpen, setPodModalOpen] = useState(false);


    const [showReturn, setShowReturn] = useState(false);

    const [selected, setSelected] = useState([]);



    const dispatch = useDispatch();
    // ======================
    // State
    // ======================

    const [data, setData] = useState([]);
    const [filterText, setFilterText] = useState('');
    const [selectedRows, setSelectedRows] = useState([]);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [imageModal, setImageModal] = useState(false);
    const [selectedImage, setSelectedImage] = useState('');

    const [sortConfig, setSortConfig] = useState({
        field: 'returnDateTimestamp',
        order: 'desc'
    });

    // ======================
    // Fetch Return Requests
    // ======================

    const fetchReturnRequests = async () => {

        dispatch({ type: 'loader', loader: true });

        try {
            const response = await GetReturnRequests();
            if (response?.success) {
                const formattedData = response.data.map((item, index) => {
                    const orderItem = item?.subOrderId?.orderItems?.[0];
                    return {
                        index: index + 1,
                        id: item?._id,
                        title:
                            orderItem?.productId?.name || 'N/A',
                        sku:
                            orderItem?.productVariationId?.sku ||
                            orderItem?.productId?.sku ||
                            'N/A',
                        category:
                            orderItem?.productId?.categoryId?.name || 'N/A',
                        customerName:
                            item?.subOrderId?.orderId?.userId?.firstName || 'N/A',
                        orderDateDisplay:
                            formatDate(item?.subOrderId?.createdAt),
                        orderDateTimestamp:
                            new Date(item?.subOrderId?.createdAt).getTime() || 0,
                        returnDateDisplay:
                            formatDate(item?.updatedAt),
                        returnDateTimestamp:
                            new Date(item?.updatedAt).getTime() || 0,
                        returnReason:
                            item?.reason || 'N/A',
                        refundStatus:
                            item?.refundStatus || 'Pending',
                        quantity:
                            orderItem?.quantity || 0,
                        amount:
                            item?.subOrderId?.total || 0,
                        image: item?.image,
                        status:
                            item?.status || 'Pending'
                    };
                });

                setData(formattedData);

            } else {
                showToast('error', response?.message || 'Failed to fetch return requests');
            }
        } catch (error) {
            showToast('error', error?.message || 'Something went wrong');
        } finally {
            dispatch({ type: 'loader', loader: false });
        }
    };

    useEffect(() => {
        fetchReturnRequests();
    }, []);

    const handleView = (image) => {
        if (!image) {
            showToast('error', 'Image not available');
            return;
        }

        setSelectedImage(`${IMAGE_URL}/${image}`);
        setImageModal(true);
    };

    // ======================
    // Handle Status Update
    // ======================



    const handleStatusUpdate = async (id, status) => {

        const confirmUpdate = window.confirm(
            `Are you sure you want to ${status} this return request?`
        );

        if (!confirmUpdate) return;

        dispatch({ type: 'loader', loader: true });
        try {
            const res = await UpdateStatus({
                id,
                status
            });
            if (res?.success) {
                showToast('success', res?.message || 'Status updated successfully');
                fetchReturnRequests();
            } else {
                showToast('error', res?.message || 'Failed to update status');
            }
        } catch (error) {
            showToast('error', error?.message || 'Something went wrong');
        } finally {
            dispatch({ type: 'loader', loader: false });
        }
    };

    // ======================
    // Columns
    // ======================

    const allColumns = useMemo(() => [

        {
            name: 'Tracking ID',
            selector: row => row.title,
            sortable: true,
            cell: row => (
                <div className="d-flex flex-column py-1">
                    <span className="text-dark">
                        5656565565
                    </span>
                    <span className="text-muted small">
                        eKart-Non Large
                    </span>
                </div>
            )
        },

        {
            name: 'Order ID',
            selector: row => row.title,
            sortable: true,
            cell: row => (
                <Link to="javascript:void(0);" onClick={() => setShowReturn(true)}>
                    <div className="d-flex flex-column py-1">
                        <span className="text-dark">
                            OR5656565565
                        </span>
                        <span className="text-muted small">
                            eKart-Non Large
                        </span>
                    </div>
                </Link>

            )
        },

        // {
        //     name: 'SKU',
        //     selector: row => row.sku,
        //     sortable: true,
        //     cell: row => (
        //         <Link
        //             to="javascript:void(0);"
        //             className="text-st text-decoration-none"
        //         >
        //             {row.sku}
        //         </Link>
        //     )
        // },
        // {
        //     name: 'Product',
        //     selector: row => row.title,
        //     sortable: true
        // },

        {
            name: "Product",
            width: "250px",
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
                                {row.title}
                            </div>

                            <div
                                className="small"
                                style={{ whiteSpace: "nowrap" }}
                            >
                                SKU ID: ZRGBS326005D
                            </div>
                        </div>
                    </div>
                </Link>
            )
        },
        {
            name: 'Category',
            selector: row => row.category,
            sortable: true
        },
        {
            name: 'Customer Name',
            selector: row => row.customerName,
            sortable: true
        },
        {
            name: 'Order Date',
            selector: row => row.orderDateDisplay,
            sortable: true
        },
        {
            name: 'Return Date',
            selector: row => row.returnDateDisplay,
            sortable: true
        },
        {
            name: 'Reason',
            selector: row => row.returnReason,
            sortable: true
        },
         {
            name: 'Bag ID',
            // selector: row => row.bag_id,
            sortable: true,
            cell: row => (
                <Link
                    to="javascript:void(0);"
                    className="text-st text-decoration-none"
                >
                    standard
                </Link>
            )
        },
        {
            name: 'Refund Status',
            selector: row => row.refundStatus,
            sortable: true,
            cell: row => (
                <Badge
                    color={
                        row.refundStatus === 'Refunded'
                            ? 'success'
                            : row.refundStatus === 'Pending'
                                ? 'warning'
                                : 'secondary'
                    }
                    pill
                >
                    {row.refundStatus}
                </Badge>
            )
        },
        {
            name: 'Quantity',
            selector: row => row.quantity,
            sortable: true,
            right: true
        },
        {
            name: 'Amount',
            selector: row => row.amount,
            sortable: true,
            cell: row => `₹${row.amount}`
        },
        {
            name: 'Image',
            selector: row => row.image,
            cell: row => (
                <Button className='btn btn-sm btn-warning' onClick={() => handleView(row.image)}>
                    <FaEye size={20} />
                </Button>
            )
        },
        {
            name: 'Status',
            selector: row => row.status,
            sortable: true,
            cell: row => (
                <Badge
                    color={
                        row.status === 'Approved'
                            ? 'success'
                            : row.status === 'Rejected'
                                ? 'danger'
                                : 'warning'
                    }
                    pill
                >
                    {row.status}
                </Badge>
            )
        },
        {
            name: 'Action',
            cell: row => (
                <>
                    <Button
                        id={`action-popover-${row.id}`}
                        color="primary"
                        size="sm"
                    >
                        <FaEllipsis />
                    </Button>

                    <UncontrolledPopover
                        placement="bottom-end"
                        target={`action-popover-${row.id}`}
                        trigger="legacy"
                    >
                        <PopoverHeader>Update Status</PopoverHeader>

                        <PopoverBody className="action-popover-body">
                            <div className="d-flex flex-column gap-2">
                                <Button
                                    color="success"
                                    size="sm"
                                    block
                                    disabled={row.status === 'Approved'}
                                    onClick={() => handleStatusUpdate(row.id, 'Approved')}
                                >
                                    Approve
                                </Button>

                                <Button
                                    color="danger"
                                    size="sm"
                                    block
                                    disabled={row.status === 'Rejected'}
                                    onClick={() => handleStatusUpdate(row.id, 'Rejected')}
                                >
                                    Reject
                                </Button>

                                <Button
                                    color="success"
                                    size="sm"
                                    block
                                    onClick={() => handleStatusUpdate(row.id, 'QC_Passed')}
                                >
                                    QC Pass
                                </Button>

                                <Button
                                    color="danger"
                                    size="sm"
                                    block
                                    onClick={() => handleStatusUpdate(row.id, 'QC_Failed')}
                                >
                                    QC Fail
                                </Button>
                            </div>
                        </PopoverBody>
                    </UncontrolledPopover>
                </>
            ),
        },
    ], []);

    // ======================
    // Presets
    // ======================

    const presets = {
        'Default View': [
            'Tracking ID',
            'Order ID',
            'SKU',
            'Product',
            'Bag ID',
            'Customer Name',
            'Status',
            'Refund Status',
            'image',
            'Action'
        ],

        'Full View': allColumns.map(col => col.name)
    };

    // ======================
    // Visible Columns
    // ======================

    const [visibleColumns, setVisibleColumns] = useState(
        presets['Default View']
    );

    const toggleColumn = (columnName) => {

        setVisibleColumns(prev =>
            prev.includes(columnName)
                ? prev.filter(col => col !== columnName)
                : [...prev, columnName]
        );
    };

    const applyPreset = (presetName) => {
        setVisibleColumns(presets[presetName]);
        setDropdownOpen(false);
    };

    // ======================
    // Filter + Sort
    // ======================

    const filteredAndSortedData = useMemo(() => {
        let currentData = [...data];
        // Search Filter
        if (filterText) {
            const lowerCaseFilter = filterText.toLowerCase();
            currentData = currentData.filter(item =>
                Object.values(item).some(value =>
                    value !== null &&
                    value !== undefined &&
                    value.toString().toLowerCase().includes(lowerCaseFilter)
                )
            );
        }

        // Sorting

        currentData.sort((a, b) => {
            const valA = a[sortConfig.field];
            const valB = b[sortConfig.field];
            if (typeof valA === 'string') {
                return sortConfig.order === 'asc'
                    ? valA.localeCompare(valB)
                    : valB.localeCompare(valA);
            }

            return sortConfig.order === 'asc'
                ? valA - valB
                : valB - valA;
        });
        return currentData;
    }, [data, filterText, sortConfig]);

    // ======================
    // Table Columns
    // ======================

    const columnsToShow = allColumns.filter(col =>
        visibleColumns.includes(col.name)
    );

    // ======================
    // Row Selection
    // ======================

    const handleRowSelected = (state) => {
        setSelectedRows(state.selectedRows);
    };

    // ======================
    // Counters
    // ======================


    const counters = useMemo(() => [
        {
            title: "Expected Today",
            count: data.length,
            icon: <FaList size={22} />,
            dotBg: "#073B8A",
            bgColor: "#073B8A",
            lightBg: "#EAF1FC"
        },
        {
            title: "Handover In Progress",
            count: data.filter(
                item => item.refundStatus !== "Refunded"
            ).length,
            icon: <FaExclamationCircle size={22} />,
            dotBg: "#E3A008",
            bgColor: "#073B8A",
            lightBg: "#EAF1FC"
        },
        {
            title: "Handed Over",
            count: data.filter(
                item => item.refundStatus === "Refunded"
            ).length,
            icon: <FaCheckCircle size={22} />,
            dotBg: "#198754",
            bgColor: "#073B8A",
            lightBg: "#EAF1FC"
        }
    ], [data]);

    const [activeTab, setActiveTab] = useState('2');



    // ======================
    // Render
    // ======================

    return (
        <div>


            <Row className='mb-3'>
                <Col md="3">
                    <Select
                        options={options}
                        value={selected}
                        onChange={setSelected}
                        placeholder="Location"
                        isSearchable={true}
                        isClearable={true}
                    />
                </Col>
                <Col md="9">
                    <div className='text-end'>
                        <Button
                            onClick={() => setPodModalOpen(true)}
                            // tag={Link}
                            // to="/proof-of-delivery"
                            color="primary"
                            outline
                            size="sm"
                            className="py-2"
                        >
                            <FaArrowDown className="me-1" />
                            Proof of Delivery
                        </Button>
                    </div>
                </Col>
            </Row>

            <Row className='mb-3'>
                <Col md="12">
                    <InfoBar />
                </Col>
            </Row>

            <Row className="row-cols-1 row-cols-sm-2 row-cols-lg-3 g-3 mb-3">
                {counters.map((item, index) => (
                    <Col key={index}>
                        <Link to="#" className='text-decoration-none'>
                            <Card
                                className="h-100 border-0 shadow-sm bg-light"
                                style={{
                                    borderRadius: "14px",
                                    borderBottom: `3px solid ${item.bgColor}`
                                }}
                            >
                                <CardBody className="p-3">
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div>
                                            <h2
                                                className="fw-bold mb-2"
                                                style={{
                                                    color: "#183B65",
                                                    fontSize: "30px",
                                                    lineHeight: "1.3"
                                                }}
                                            >
                                                {item.count}
                                            </h2>
                                            <h6 className="mb-2 fw-semibold text-secondary">
                                                {item.title}
                                            </h6>
                                            <div className="d-flex align-items-center gap-1">
                                                <span
                                                    className="rounded-circle"
                                                    style={{
                                                        width: "7px",
                                                        height: "7px",
                                                        backgroundColor: item.dotBg
                                                    }}
                                                />
                                                <small className="text-muted">
                                                    Returns overview
                                                </small>
                                            </div>
                                        </div>
                                        <div
                                            className="rounded-3 d-flex align-items-center justify-content-center"
                                            style={{
                                                width: "54px",
                                                height: "54px",
                                                backgroundColor: item.lightBg,
                                                color: item.bgColor,
                                                fontSize: "23px"
                                            }}
                                        >
                                            {item.icon}
                                        </div>
                                    </div>
                                </CardBody>
                            </Card>
                        </Link>
                    </Col>
                ))}

            </Row>

            <hr />

            {/* Search + Actions */}
            <Row className="mt-3">
                <Col md="12">
                    <ReturnFilter />
                </Col>
                <Col
                    md="12"
                    className="d-flex justify-content-end"
                >

                    <div className="position-relative me-2">
                        <Button
                            color="primary"
                            size="sm"
                            onClick={() => setDropdownOpen(!dropdownOpen)}
                        >
                            Customize Columns
                            <RiArrowDropDownLine size={20} />
                        </Button>

                        {dropdownOpen && (

                            <div
                                className="position-absolute bg-white border rounded shadow-sm mt-1 p-2"
                                style={{
                                    maxHeight: '300px',
                                    overflowY: 'auto',
                                    zIndex: 1000,
                                    minWidth: '220px'
                                }}
                            >

                                <strong className="d-block px-2 mb-2">
                                    Select Columns
                                </strong>

                                {allColumns.map((col, index) => (

                                    <label
                                        key={index}
                                        className="dropdown-item d-flex align-items-center"
                                    >

                                        <input
                                            type="checkbox"
                                            className="form-check-input me-2"
                                            checked={visibleColumns.includes(col.name)}
                                            onChange={() => toggleColumn(col.name)}
                                        />

                                        {col.name}

                                    </label>

                                ))}

                                <hr />

                                <div className="px-2">

                                    <div
                                        className="dropdown-item text-primary cursor-pointer"
                                        onClick={() => applyPreset('Default View')}
                                    >
                                        Default View
                                    </div>

                                    <div
                                        className="dropdown-item text-primary cursor-pointer"
                                        onClick={() => applyPreset('Full View')}
                                    >
                                        Full View
                                    </div>

                                </div>

                            </div>
                        )}

                    </div>

                    <CSVLink
                        data={
                            selectedRows.length
                                ? selectedRows
                                : filteredAndSortedData
                        }
                        filename="return_orders.csv"
                        className="btn btn-success btn-sm"
                    >
                        Download
                    </CSVLink>
                </Col>
            </Row>

            <hr />

            <Row>
                <Col md="12">
                    <Card>
                        <CardBody>
                            <DataTable
                                columns={columnsToShow}
                                data={filteredAndSortedData}
                                pagination
                                striped
                                responsive
                                selectableRows
                                highlightOnHover
                                persistTableHead
                                defaultSortFieldId={1}
                                onSelectedRowsChange={handleRowSelected}
                            />

                        </CardBody>
                    </Card>
                </Col>
            </Row>
            <Modal
                isOpen={imageModal}
                toggle={() => setImageModal(false)}
                centered
                size="lg"
            >
                <ModalHeader toggle={() => setImageModal(false)}>
                    Return Request Image
                </ModalHeader>

                <ModalBody className="text-center">
                    {selectedImage && (
                        <img
                            src={`${IMAGE_URL}${selectedImage}`}
                            alt="Return Request"
                            className="img-fluid rounded"
                            style={{
                                maxHeight: '500px',
                                maxWidth: '100%',
                                objectFit: 'contain'
                            }}
                        />
                    )}
                </ModalBody>

                <ModalFooter>
                    <Button
                        color="secondary"
                        onClick={() => setImageModal(false)}
                    >
                        Close
                    </Button>
                </ModalFooter>
            </Modal>

            <ReturnDetailSidebar
                isOpen={showReturn}
                toggle={() => setShowReturn(false)}
                data={{
                    trackingId: "EMPC6773101794",
                    orderId: "OD439182298563121100",
                    returnId: "10353911180191623653954344",
                }}
            />

            <PODModal
                isOpen={podModalOpen}
                toggle={() => setPodModalOpen(false)}
                dateOptions={dateOptions}
                vendorOptions={vendorOptions}
                onDownload={handleDownloadPOD}
            />

        </div>
    );
};

export default ImportantForTodyTab;