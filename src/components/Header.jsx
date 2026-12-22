import React, { useEffect, useState } from 'react';
import {
  Navbar, NavbarBrand, Button, UncontrolledDropdown,
  DropdownToggle,
  DropdownMenu,
  DropdownItem,
} from 'reactstrap';
import { FaAngleLeft, FaAngleRight, FaBars, FaHome } from 'react-icons/fa';
import LogoLg from '../assets/images/logo-lg.png'
import LogLight from '../assets/images/logo/logo-foot.png'
import { FaUserCircle, FaBell } from 'react-icons/fa';
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

import { IoMdAlert } from "react-icons/io";
import { Link, useNavigate } from 'react-router-dom';
import { FaLongArrowAltRight } from "react-icons/fa";
import { useDispatch, useSelector } from 'react-redux';
import { LOGOUT } from '../reducers/authReducer';
import { showToast } from './ToastifyNotification';
import { GetNotifications } from '../api/notificationAPI';
import { formatDistanceToNow } from 'date-fns';
import ZozoSerach from './ZozoSerach';
export default function Header({ toggleSidebar, toggleCollapse }) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const dispatch = useDispatch();
  const isAuthenticated = useSelector(state => state.auth?.isAuthenticated) || false;
  const user = useSelector(state => state.auth?.user) || {};
  const navigate = useNavigate();

  const handleLogout = () => {
    // Dispatch the logout action
    dispatch({ type: LOGOUT });
    navigate('/login'); // Redirect upon successful login
    showToast('success', 'You have been logged out successfully')
  };

  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        // Replace with your actual API call
        const response = await GetNotifications();
        if (response.success) {
          const responsedata = response.data;
          setNotifications(responsedata);
        }
      } catch (error) {
        console.error('Error fetching notifications:', error);
      }
    };
    // if(auth){
    fetchNotifications();
    // }
  }, []);

  return (
    <>
      <Navbar className="border-bottom st-bg justify-content-between sticky-top">
        <div className="d-lg-none d-flex align-items-center">
          <Button color="link" className="d-lg-none" onClick={toggleSidebar}>
            <FaBars color="#fff" />
          </Button>
          <NavbarBrand className="mb-0 h1 ms-2 d-lg-none">
            <img src={LogoLg} alt="Zozo logo" width="100px" className='d-none d-sm-block' />
            <img src={LogLight} alt="Zozo logo" width="100px" className='d-block d-sm-none'/>
          </NavbarBrand>
        </div>
        <div className="d-none d-lg-block">
          <Button
            style={{
               marginTop:'-3px'
            }}
            onClick={() => {
              toggleCollapse();
              setIsCollapsed(!isCollapsed);
            }}
            className='bg-transparent text-st border-0 p-0'
          >
            <span className="ms-2">
              {isCollapsed ? <FaAngleRight size={18} className='text-white' /> : <FaAngleLeft className='text-white' size={18}/>}
            </span>
          </Button>
          <span className="ms-1 fw-bold small text-white fst-italic">
            Seller Hub
          </span>
        </div>
        <div className='d-none d-sm-block'>
           <ZozoSerach />
        </div>
        <div className="d-flex gap-1">
          <UncontrolledDropdown>
            <DropdownToggle
              color="light"
              className="d-flex align-items-center border-0 bg-transparent"
            >
              <FaBell size={20} color="#fc0" />
            </DropdownToggle>
            <DropdownMenu end style={{ maxHeight: '300px', overflowY: 'auto' }}>
              <DropdownItem header>Notifications</DropdownItem>
              {notifications.length === 0 ? (
                <DropdownItem disabled>No new notifications</DropdownItem>
              ) : (
                notifications.map((notification) => (
                  <>
                    <DropdownItem>
                      <div className="fw-bold">{notification.title}</div>
                      <div>{notification.message}</div>
                      <small className="text-muted">
                        {formatDistanceToNow(new Date(notification.createdAt), { addSuffix: true })}
                      </small>
                    </DropdownItem>
                    <DropdownItem divider />
                  </>
                ))
              )}
              < DropdownItem > View all notifications</DropdownItem>
            </DropdownMenu>
          </UncontrolledDropdown>

          {/* Profile Dropdown */}
          <UncontrolledDropdown>
            <DropdownToggle
              // caret
              color="light"
              className="d-flex align-items-center border-0 bg-transparent"
            >
              <FaUserCircle size={20} color="#fff" />
            </DropdownToggle>
            <DropdownMenu end>
              <DropdownItem header>{user?.firstName}</DropdownItem>
              <DropdownItem divider />
              <DropdownItem tag={Link} to="/Profile">My Account</DropdownItem>
              <DropdownItem divider />
              <DropdownItem tag={Link} to="/change-password">Change Password</DropdownItem>
              <DropdownItem divider />
              <DropdownItem onClick={handleLogout}>Logout</DropdownItem>
            </DropdownMenu>
          </UncontrolledDropdown>
        </div>

        {/* <NavbarBrand className="mb-0 h1">DEFAULT</NavbarBrand> */}
        {/* <div className='text-center w-100 bg-light py-2 mt-1'>
          <IoMdAlert size={22} className='me-2' color='#fc0' />
          <small>
            Provide and verify your bank details to receive payments on your orders
          </small>
          <Link className='px-2' to="#">
            Provide bank detail
            <FaLongArrowAltRight size={22} className='text-primary ms-2' />
          </Link>
        </div> */}
      </Navbar >
    </>

  );
}
