import React, { useState, useEffect } from 'react';
import {
    Button,
    Card,
    CardBody,
    Col,
    Input,
    Row,
    FormGroup,
    InputGroup,
} from 'reactstrap';
import { FaCheckCircle, FaTimesCircle } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { showToast } from '../../../components/ToastifyNotification'; // Assuming you have this
import { GetBrandById, GetBrands } from '../../../api/brandAPI';
import { useDispatch } from 'react-redux';
import { IMAGE_URL } from '../../../utils/api-config';
import { CheckVendorBrand, GetVendorApprovedBrands } from '../../../api/vendorBrandAPI';
import AddVendorBrandModal from './AddVendorBrandModal';
import Select from "react-select";


const SelectBrand = ({ currentStep, setCurrentStep, listingData, onListingDataChange }) => {
    const [brandNameInput, setBrandNameInput] = useState('');
    const [checkedBrandStatus, setCheckedBrandStatus] = useState(null); // 'success', 'error', null
    const [confirmedBrandId, setConfirmedBrandId] = useState(listingData.brandId || null); // Store the ID of the brand that passed check or was selected
    const [brandDetails, setBrandDetails] = useState(null); // List of available brands
    const [recentlyUsedBrands, setRecentlyUsedBrands] = useState([]);
    const [vendorApprovedBrands, setVendorApprovedBrands] = useState([]);

    const dispatch = useDispatch();

    // Effect to update local state if listingData.brandId changes from parent
    useEffect(() => {
        const loadVendorApprovedBrand = async () => {
            try {
                dispatch({ type: 'loader', loader: true });

                const res = await GetVendorApprovedBrands({
                    categoryId: listingData?.categoryId
                });

                if (res.success) {
                    setVendorApprovedBrands(res.data);
                }
            } catch (err) {
                showToast('error', err);
            } finally {
                dispatch({ type: 'loader', loader: false });
            }
        };

        loadVendorApprovedBrand();
    }, []);

    useEffect(() => {
        const loadBrand = async () => {
            if (!listingData.brandId) return;

            try {
                dispatch({ type: 'loader', loader: true });

                const res = await GetBrandById(listingData.brandId);

                if (res.success) {
                    setBrandDetails(res.data);
                    setBrandNameInput(res.data.name);
                    setConfirmedBrandId(res.data._id);
                    setCheckedBrandStatus('success');
                }
            } catch (err) {
                showToast('error', err);
            } finally {
                dispatch({ type: 'loader', loader: false });
            }
        };

        loadBrand();
    }, [listingData.brandId]);


    const handleBrandCheck = async () => {
        if (!brandNameInput.trim()) {
            showToast('error', 'Please enter a brand name');
            return;
        }

        dispatch({ type: 'loader', loader: true });

        try {
            const res = await CheckVendorBrand({
                brandName: brandNameInput,
                categoryId: listingData?.categoryId
            });

            if (res.success) {
                setCheckedBrandStatus('success');
                setConfirmedBrandId(res.data?._id || null);
                setBrandDetails(res.data || {});
                setBrandNameInput(res.data?.name);
                showToast('success', res.message);
            } else {
                setCheckedBrandStatus('error');
                setConfirmedBrandId(null);

                showToast('error', res.message);
            }
        } catch (err) {
            showToast('error', err);
        } finally {
            dispatch({ type: 'loader', loader: false });
        }
    };

    const handleCreateNewListing = () => {
        if (confirmedBrandId) {
            // Update the parent's listingData with the selected brandId
            onListingDataChange({ brandId: confirmedBrandId });
            setCurrentStep(prev => prev + 1); // Move to the next step
        } else {
            showToast('error', 'Please check and confirm a brand first.');
        }
    };

    const handleRecentBrandSelect = (brand) => {
        setBrandNameInput(brand.name);
        setConfirmedBrandId(brand.id);
        setCheckedBrandStatus('success');
        onListingDataChange({ brandId: brand.id }); // Update parent's state immediately
        setCurrentStep(prev => prev + 1); // Move to the next step
    };

    const [modal, setModal] = useState(false);


    return (
        <>
            <Row>
                {/* Left Panel */}
                <Col md={6}>
                    <Card className="mb-4">
                        <CardBody>
                            <h5>Check for the Brand you want to sell</h5>
                            <FormGroup className="gap-2 mt-3">
                                <Select
                                    placeholder="Select a brand"
                                    isSearchable
                                    isClearable
                                    options={vendorApprovedBrands.map((brand) => ({
                                        value: brand._id,
                                        label: brand.name,
                                    }))}
                                    value={
                                        vendorApprovedBrands
                                            .filter((brand) => brand._id === confirmedBrandId)
                                            .map((brand) => ({
                                                value: brand._id,
                                                label: brand.name,
                                            }))[0] || null
                                    }
                                    onChange={(selectedOption) => {
                                        const selectedId = selectedOption?.value || '';

                                        const selectedBrand = vendorApprovedBrands.find(
                                            (b) => b._id === selectedId
                                        );

                                        setConfirmedBrandId(selectedId);
                                        setBrandNameInput(selectedBrand?.name || '');
                                        setCheckedBrandStatus(selectedId ? 'success' : '');
                                        onListingDataChange({ brandId: selectedId });
                                    }}
                                    noOptionsMessage={() => "No brands found"}
                                />

                            </FormGroup>

                            {checkedBrandStatus === 'success' && (
                                <div className="bg-light p-3 mt-4 border rounded d-flex align-items-center">
                                    <FaCheckCircle className="text-success me-2 fs-4" />
                                    <span>You can start selling under this brand</span>
                                </div>
                            )}

                            {checkedBrandStatus === 'error' && (
                                <div className="bg-light p-3 mt-4 border rounded d-flex align-items-center">
                                    <FaTimesCircle className="text-danger me-2 fs-4" />
                                    <span>Brand "{brandNameInput}" is not allowed or does not exist.</span>
                                </div>
                            )}

                            {confirmedBrandId && checkedBrandStatus === 'success' && (
                                <Button className="mt-2 btn-primary btn-sm" onClick={handleCreateNewListing}>
                                    Create new listing
                                </Button>
                            )}

                            <div className="text-center my-3">
                                <span className="badge bg-secondary">OR</span>
                            </div>

                            <p>Select one of your recently used brands from below</p>
                            {recentlyUsedBrands.length > 0 ? (
                                recentlyUsedBrands.map((brand) => (
                                    <Link
                                        key={brand.id}
                                        className="text-primary fw-bold text-decoration-none me-3"
                                        onClick={() => handleRecentBrandSelect(brand)}
                                        style={{ cursor: 'pointer' }}
                                    >
                                        {brand.name}
                                    </Link>
                                ))
                            ) : (
                                <p className="text-muted">
                                    No recently used brands.
                                    <span className='ms-2'>
                                        <Button onClick={() => setModal(true)} className='btn- btn-primary btn-sm border-0'>
                                            Apply for Brand
                                        </Button>
                                    </span>
                                </p>
                            )}
                        </CardBody>
                    </Card>
                </Col>

                {/* Right Panel (Brand Guidelines - No changes needed here for state) */}
                <Col md={6}>
                    <Card>
                        <CardBody>
                            <h5>Basic brand name guidelines to follow</h5>
                            <p className="text-muted">Use this quick guide to avoid brand name violation</p>

                            <Card className="mb-3">
                                <CardBody>
                                    <Row>
                                        <Col md={6}>
                                            <strong>Check the correct spelling</strong>
                                            <p className="text-danger mb-1">
                                                <FaTimesCircle className="me-1" /> AAdidass
                                            </p>
                                            <p className="text-success">
                                                <FaCheckCircle className="me-1" /> Adidas
                                            </p>
                                        </Col>
                                        <Col md={6}>
                                            <strong>Use full forms</strong>
                                            <p className="text-danger mb-1">
                                                <FaTimesCircle className="me-1" /> CK
                                            </p>
                                            <p className="text-success">
                                                <FaCheckCircle className="me-1" /> Calvin Klein
                                            </p>
                                        </Col>
                                    </Row>
                                </CardBody>
                            </Card>

                            <Card>
                                <CardBody>
                                    <strong>Avoid extra details</strong>
                                    <Row>
                                        <Col md={4}>
                                            <p className="text-muted mb-1">Vertical name</p>
                                            <p className="text-danger mb-1">
                                                <FaTimesCircle className="me-1" /> Nike Shoes
                                            </p>
                                            <p className="text-success">
                                                <FaCheckCircle className="me-1" /> Nike
                                            </p>
                                        </Col>
                                        <Col md={4}>
                                            <p className="text-muted mb-1">Product series</p>
                                            <p className="text-danger mb-1">
                                                <FaTimesCircle className="me-1" /> Apple Iphones
                                            </p>
                                            <p className="text-success">
                                                <FaCheckCircle className="me-1" /> Apple
                                            </p>
                                        </Col>
                                        <Col md={4}>
                                            <p className="text-muted mb-1">Product description</p>
                                            <p className="text-danger mb-1">
                                                <FaTimesCircle className="me-1" /> Sandisk 32GB
                                            </p>
                                            <p className="text-success">
                                                <FaCheckCircle className="me-1" /> Sandisk
                                            </p>
                                        </Col>
                                    </Row>
                                </CardBody>
                            </Card>
                        </CardBody>
                    </Card>
                </Col>
            </Row>

            {/* add bard model */}
            <AddVendorBrandModal
                isOpen={modal}
                toggle={() => setModal(false)}
            />
        </>
    );
};

export default SelectBrand;