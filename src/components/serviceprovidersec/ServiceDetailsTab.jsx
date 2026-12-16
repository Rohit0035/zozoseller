
import React from "react";
import { Col, Row } from "reactstrap";
import boximg from "../../assets/images/common/login-img.jpg"

const ServiceDetailsTab = () => {
    const images = [
        {
            image: boximg,
            title: "Campaign Management",
        },
        {
            image: boximg,
            title: "Customized Strategies",
        },
        {
            image: boximg,
            title: "Account Growth",
        },
        {
            image: boximg,
            title: "Happy Customers",
        },
        {
            image: boximg,
            title: "Complete Account Management",
        },
    ];

    return (
        <div>
            <h6 className="fw-semibold mb-3">Service Details</h6>

            <Row className="g-3">
                {images.map((item, index) => (
                    <Col xs="12" sm="6" md="3" lg="3" key={index}>
                        <div className="border rounded overflow-hidden bg-light">
                            <img
                                src={item.image}
                                alt={item.title}
                                className="img-fluid w-100"
                                style={{
                                    height: "230px",
                                    objectFit: "cover",
                                }}
                            />
                        </div>
                        <div className="small fw-semibold mt-2">
                            {item.title}
                        </div>
                    </Col>
                ))}
            </Row>
        </div>
    );
};

export default ServiceDetailsTab;
