
import React, { useEffect } from 'react';
import {
  Offcanvas,
  OffcanvasHeader,
  OffcanvasBody
} from 'reactstrap';

import sidebarMenu from '../data/sidebarMenu';
import { Link, useLocation } from 'react-router-dom';
import LogoLg from '../assets/images/logo-lg.png';

import '../assets/styles/sidebarmobile.css';

export default function SidebarOffcanvas({ isOpen, toggle }) {
  const location = useLocation();

  // Close sidebar when route changes
  useEffect(() => {
    if (isOpen) {
      toggle();
    }
  }, [location.pathname]);

  return (
    <Offcanvas
      isOpen={isOpen}
      toggle={toggle}
      direction="start"
      className="mobile-sidebar"
    >
      <OffcanvasHeader toggle={toggle}>
        <img src={LogoLg} alt="Zozo logo" width="120px" />
      </OffcanvasHeader>

      <OffcanvasBody>
        <ul className="list-unstyled sidebar-list">

          {sidebarMenu.map((item, index) => (
            <li key={index} className="mobile-sidebar-item">

              {/* Main menu without submenu */}
              {!item.submenu ? (
                <Link
                  to={item.path}
                  className={`mobile-sidebar-link text-dark ${location.pathname === item.path ? 'active' : ''
                    }`}
                  onClick={toggle}
                >
                  {/* <span className="mobile-icon">{item.icon}</span> */}
                  <span>{item.label}</span>
                </Link>
              ) : (
                <>
                  <div className="mobile-sidebar-heading">
                    {/* <span className="mobile-icon">{item.icon}</span> */}
                    <span>{item.label}</span>
                  </div>

                  <ul>
                    {item.submenu.map((sub, i) => (
                      <li key={i}>
                        <Link
                          to={sub.path}
                          className="mobile-sidebar-link"
                          onClick={toggle}
                        >
                          {sub.label}
                        </Link>

                        {sub.children && (
                          <ul>
                            {sub.children.map((child, ci) => (
                              <li key={ci}>
                                <Link
                                  to={child.path}
                                  className="mobile-sidebar-link"
                                  onClick={toggle}
                                >
                                  {child.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    ))}
                  </ul>
                </>
              )}

            </li>
          ))}

        </ul>
      </OffcanvasBody>
    </Offcanvas>
  );
}
