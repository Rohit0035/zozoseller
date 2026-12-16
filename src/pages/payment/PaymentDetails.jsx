
import React, { useMemo, useState } from "react";
import { Card, CardBody, Container } from "reactstrap";
import { subDays, startOfDay, endOfDay } from "date-fns";

import PaymentDetailsHeader from "../../components/payments/paymentdetail/PaymentDetailsHeader";
import PaymentDetailsTypeFilters from "../../components/payments/paymentdetail/PaymentDetailsTypeFilters";
import PaymentDetailsTabs from "../../components/payments/paymentdetail/PaymentDetailsTabs";
import PaymentDetailsServiceTabs from "../../components/payments/paymentdetail/PaymentDetailsServiceTabs";
import PaymentDetailsFilters from "../../components/payments/paymentdetail/PaymentDetailsFilters";
import PaymentDetailsTable from "../../components/payments/paymentdetail/PaymentDetailsTable";

import {
    paymentDetailData,
    paymentMainTabs,
    paymentServiceTabs,
    paymentFilterConfig,
} from "../../data/paymentDetailData";

const PaymentDetails = () => {
    const [activeTab, setActiveTab] = useState("orders");
    const [activeServiceTab, setActiveServiceTab] = useState("storage");

    // New top filters
    const [paymentPeriod, setPaymentPeriod] = useState("Upcoming");
    const [paymentType, setPaymentType] = useState("Postpaid");

    const [dateRange, setDateRange] = useState({
        startDate: subDays(new Date(), 30),
        endDate: new Date(),
        key: "selection",
    });

    const [search, setSearch] = useState("");

    const [filterField, setFilterField] = useState("");
    const [filterValue, setFilterValue] = useState("");
    const [appliedFilter, setAppliedFilter] = useState({
        field: "",
        value: "",
    });

    const filteredData = useMemo(() => {
        return paymentDetailData.filter((item) => {
            const matchesPeriod =
                item.paymentStatus === paymentPeriod;

            const matchesType =
                item.paymentType === paymentType;

            const itemDate = new Date(`${item.paymentDate}T00:00:00`);
            const matchesDate =
                itemDate >= startOfDay(dateRange.startDate) &&
                itemDate <= endOfDay(dateRange.endDate);

            const matchesTab =
                item.category === activeTab;

            const matchesService =
                activeTab !== "services" ||
                item.serviceCategory === activeServiceTab;

            const searchText = search.toLowerCase();

            const matchesSearch =
                !search ||
                item.orderId?.toLowerCase().includes(searchText) ||
                item.orderItemId?.toLowerCase().includes(searchText) ||
                item.product?.toLowerCase().includes(searchText) ||
                item.sku?.toLowerCase().includes(searchText) ||
                item.transactionType?.toLowerCase().includes(searchText);

            const matchesAppliedFilter =
                !appliedFilter.field ||
                item[appliedFilter.field] === appliedFilter.value;

            return (
                matchesPeriod &&
                matchesType &&
                matchesDate &&
                matchesTab &&
                matchesService &&
                matchesSearch &&
                matchesAppliedFilter
            );
        });
    }, [
        paymentPeriod,
        paymentType,
        dateRange,
        activeTab,
        activeServiceTab,
        search,
        appliedFilter,
    ]);

    const totalAmount = filteredData.reduce(
        (total, item) => total + item.netAmount,
        0
    );

    const handleApplyFilter = () => {
        setAppliedFilter({
            field: filterField,
            value: filterValue,
        });
    };

    const handleResetFilter = () => {
        setFilterField("");
        setFilterValue("");
        setAppliedFilter({
            field: "",
            value: "",
        });
    };

    const handleDownload = () => {
        const headers = [
            "Order ID",
            "Order Item ID",
            "Product",
            "SKU",
            "Payment Date",
            "Expected Date",
            "Payment Period",
            "Payment Type",
            "Transaction Type",
            "Gross Amount",
            "Deductions",
            "Tax",
            "Net Amount",
            "Status",
        ];

        const rows = filteredData.map((item) => [
            item.orderId,
            item.orderItemId,
            item.product || "",
            item.sku || "",
            item.paymentDate,
            item.expectedDate,
            item.paymentStatus,
            item.paymentType,
            item.transactionType,
            item.grossAmount,
            item.deductions,
            item.tax,
            item.netAmount,
            item.status,
        ]);

        const csvContent = [
            headers,
            ...rows,
        ]
            .map((row) =>
                row
                    .map((value) =>
                        `"${String(value ?? "").replace(/"/g, '""')}"`
                    )
                    .join(",")
            )
            .join("\n");

        const blob = new Blob([csvContent], {
            type: "text/csv;charset=utf-8;",
        });

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = `ZOZO-KART-Payment-Details-${new Date()
            .toISOString()
            .slice(0, 10)}.csv`;

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    };

    return (
        <>
            <Card className="border-0">
                <CardBody className="pt-0">

                    {/* Header */}
                    <PaymentDetailsHeader
                        dateRange={dateRange}
                        setDateRange={setDateRange}
                        search={search}
                        setSearch={setSearch}
                        onDownload={handleDownload}
                    />

                    {/* Upcoming / Previous and Postpaid / Prepaid */}
                    <PaymentDetailsTypeFilters
                        paymentPeriod={paymentPeriod}
                        setPaymentPeriod={setPaymentPeriod}
                        paymentType={paymentType}
                        setPaymentType={setPaymentType}
                    />

                    {/* Main Tabs */}
                    <PaymentDetailsTabs
                        tabs={paymentMainTabs}
                        activeTab={activeTab}
                        setActiveTab={setActiveTab}
                    />

                    {/* Services Sub Tabs */}
                    {activeTab === "services" && (
                        <PaymentDetailsServiceTabs
                            tabs={paymentServiceTabs}
                            activeServiceTab={activeServiceTab}
                            setActiveServiceTab={setActiveServiceTab}
                            data={paymentDetailData}
                        />
                    )}

                    {/* Existing Filter */}
                    <PaymentDetailsFilters
                        filterConfig={paymentFilterConfig}
                        filterField={filterField}
                        setFilterField={setFilterField}
                        filterValue={filterValue}
                        setFilterValue={setFilterValue}
                        onApply={handleApplyFilter}
                        onReset={handleResetFilter}
                    />

                    {/* Payment Table */}
                    <PaymentDetailsTable
                        data={filteredData}
                        activeTab={activeTab}
                        totalAmount={totalAmount}
                        totalRecords={filteredData.length}
                    />

                </CardBody>
            </Card>
        </>
    );
};

export default PaymentDetails;
