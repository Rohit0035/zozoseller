import React from "react";
import {
    Card,
    CardBody,
    Row,
    Col,
    Table,
    Badge
} from "reactstrap";

import { Link } from "react-router-dom";
import { FaTicketAlt } from "react-icons/fa";

const MyTicketsCard = () => {
    const tickets = [
        {
            id: "IN26120910461048083111",
            status: "Resolution Shared",
        },
        {
            id: "IN26120816574864905391",
            status: "Resolution Shared",
        },
    ];

    return (
        <Card className="m-2 rounded-3 bg-light border-0">
            <CardBody className="p-3">
                <Row className="align-items-center mb-3">
                    <Col xs="8" className="d-flex align-items-center gap-2">
                        <span className="rounded-2 st-bg  text-white  px-2 py-1">
                            2
                        </span>

                        <div>
                            <h6 className="mb-0">My Tickets</h6>
                            <small className="text-secondary">Payments</small>
                        </div>
                    </Col>

                    <Col xs="4" className="text-end">
                        <Link to="/mytickets" className="text-decoration-none">
                            View All
                        </Link>
                    </Col>
                </Row>

                <Table borderless responsive size="sm" className="mb-0">
                    <thead>
                        <tr className="border-bottom">
                            <th className="fw-normal text-secondary">
                                Reference IDs
                            </th>
                            <th className="fw-normal text-secondary text-end">
                                Status
                            </th>
                        </tr>
                    </thead>

                    <tbody>
                        {tickets.map((ticket, index) => (
                            <tr key={index} className="border-bottom">
                                <td className="align-middle">
                                    <Link
                                        to={`/ticket-details/${ticket.id}`}
                                        className="text-decoration-none text-dark"
                                    >
                                        {ticket.id}
                                    </Link>
                                </td>

                                <td className="text-end align-middle">
                                    <Link
                                        to={`/ticket-details/${ticket.id}`}
                                        className="text-decoration-none"
                                    >
                                        <Badge color="warning">
                                            {ticket.status}
                                        </Badge>
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            </CardBody>
        </Card>
    );
};

export default MyTicketsCard;