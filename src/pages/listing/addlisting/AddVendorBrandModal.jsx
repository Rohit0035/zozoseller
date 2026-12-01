
import React, { useState } from "react";

import {
    Modal,
    ModalHeader,
    ModalBody,
    ModalFooter,
    Form,
    FormGroup,
    Label,
    Input,
    Button,
} from "reactstrap";

import PerfectScrollbar from "react-perfect-scrollbar";
import "react-perfect-scrollbar/dist/css/styles.css";

const AddVendorBrandModal = ({ isOpen, toggle, onSave }) => {

    const [category, setCategory] = useState("");
    const [brandType, setBrandType] = useState("existing");

    const [formData, setFormData] = useState({
        brandName: "",
        selectedBrand: "",
        trademarkNo: "",
        brandLogo: null,
        trademarkCertificate: null,
        approvalLetter: null,
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleFileChange = (e) => {
        const { name, files } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: files[0] || null,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const data = new FormData();

        data.append("category", category);
        data.append("brandType", brandType);

        Object.entries(formData).forEach(([key, value]) => {
            if (value) {
                data.append(key, value);
            }
        });

        onSave?.(data);
    };

    return (
        <Modal
            isOpen={isOpen}
            toggle={toggle}
            centered
            size="md"
        >
            <Form onSubmit={handleSubmit}>


                <ModalHeader toggle={toggle}>
                    Add Brand
                </ModalHeader>


                <ModalBody className="p-3">

                    <PerfectScrollbar
                        options={{
                            suppressScrollX: true,
                            wheelPropagation: false,
                        }}
                        style={{
                            maxHeight: "65vh",
                            paddingRight: "10px",
                        }}
                    >

                        <FormGroup>
                            <Label>Category</Label>
                            <Input
                                type="select"
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                required
                            >
                                <option value="">Select</option>
                                <option value="Electronics">Electronics</option>
                                <option value="Fashion">Fashion</option>
                                <option value="Home & Living">Home & Living</option>
                            </Input>
                        </FormGroup>

                        <FormGroup>
                            <Label>Brand Type</Label>

                            <div className="d-flex gap-3 flex-wrap">
                                {["existing", "own", "other"].map(type => (
                                    <FormGroup check key={type}>
                                        <Input
                                            type="radio"
                                            name="brandType"
                                            checked={brandType === type}
                                            onChange={() => {
                                                setBrandType(type);

                                                setFormData({
                                                    brandName: "",
                                                    selectedBrand: "",
                                                    trademarkNo: "",
                                                    brandLogo: null,
                                                    trademarkCertificate: null,
                                                    approvalLetter: null,
                                                });
                                            }}
                                        />

                                        <Label check>
                                            {type.charAt(0).toUpperCase() + type.slice(1)}
                                        </Label>
                                    </FormGroup>
                                ))}
                            </div>
                        </FormGroup>

                        {brandType === "existing" && (
                            <FormGroup>
                                <Label>Select Brand</Label>
                                <Input
                                    type="select"
                                    name="selectedBrand"
                                    value={formData.selectedBrand}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Select</option>
                                    <option value="Nike">Nike</option>
                                    <option value="Adidas">Adidas</option>
                                    <option value="Samsung">Samsung</option>
                                </Input>
                            </FormGroup>
                        )}

                        {brandType !== "existing" && (
                            <FormGroup>
                                <Label>Brand Name</Label>
                                <Input
                                    name="brandName"
                                    value={formData.brandName}
                                    onChange={handleChange}
                                    required
                                />
                            </FormGroup>
                        )}

                        {brandType === "own" && (
                            <>
                                <FormGroup>
                                    <Label>
                                        Brand Logo *{" "}
                                        <small className="text-muted">
                                            (Only .jpg, .jpeg, .png formats are allowed)
                                        </small>
                                    </Label>

                                    <Input
                                        type="file"
                                        name="brandLogo"
                                        accept=".jpg,.jpeg,.png"
                                        onChange={handleFileChange}
                                        required
                                    />
                                </FormGroup>

                                <FormGroup>
                                    <Label>Trademark No</Label>
                                    <Input
                                        name="trademarkNo"
                                        value={formData.trademarkNo}
                                        onChange={handleChange}
                                    />
                                </FormGroup>

                                <FormGroup>
                                    <Label>
                                        Trademark Certificate *{" "}
                                        <small className="text-muted">
                                            (Only .jpg, .jpeg, .png, .pdf formats are allowed)
                                        </small>
                                    </Label>

                                    <Input
                                        type="file"
                                        name="trademarkCertificate"
                                        accept=".jpg,.jpeg,.png,.pdf"
                                        onChange={handleFileChange}
                                        required
                                    />
                                </FormGroup>
                            </>
                        )}

                        <FormGroup>
                            <Label>
                                Approval Letter *{" "}
                                <small className="text-muted">
                                    (Only .jpg, .jpeg, .png, .pdf formats are allowed)
                                </small>
                            </Label>

                            <Input
                                type="file"
                                name="approvalLetter"
                                accept=".jpg,.jpeg,.png,.pdf"
                                onChange={handleFileChange}
                                required
                            />
                        </FormGroup>

                    </PerfectScrollbar>

                </ModalBody>


                <ModalFooter>
                    <Button color="primary" type="submit">
                        Save
                    </Button>

                    <Button
                        color="secondary"
                        type="button"
                        onClick={toggle}
                    >
                        Cancel
                    </Button>
                </ModalFooter>

            </Form>
        </Modal>
    );
};

export default AddVendorBrandModal;
