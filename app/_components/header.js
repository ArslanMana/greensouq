"use client";
import React, { useState, useLayoutEffect } from "react";
import DropdownsNav from "./DropdownsNav";
import SearchNav from "./searchNav";
import SidebarMenu from "./home/SideBaarMenu";
function Header() {
  const [show, setShow] = useState(false);
  const [wanted, setWanted] = useState(false);
  useLayoutEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      // Run only on desktop
      if (window.innerWidth <= 1024) {
        return;
      }

      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (window.scrollY > 200 && !wanted) {
            setShow(false);
            setWanted(false);
          } else if (window.scrollY <= 10) {
            setShow(true);
            setWanted(false);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    // Run once initially
    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [wanted]);

  return (
    <>
      <header
        className={`bg-c-green sticky top-0 z-50  px-3 ${
          show ? "lg:pt-3 pt-2 pb-2" : "py-2"
        }`}
      >
        <div className="max-w-[86.25rem] relative w-full mx-auto">
          <div
            className={`${
              show && "lg:pb-3"
            } flex justify-between items-center gap-3`}
          >
            <div
              onClick={() => {
                if (wanted == false) {
                  setWanted(true);
                  setShow(true);
                } else {
                  setWanted(false);
                  setShow(false);
                }
              }}
              className={`overflow-hidden h-7 transition-[width] duration-300 ${
                show && !wanted ? "lg:w-0" : "w-7"
              }`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="black"
                strokeWidth="2"
                className="w-8 h-7 lg:hidden"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
              {wanted ? (
                // ❌ Close icon
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="black"
                  strokeWidth="2"
                  className="w-8 h-7 hidden lg:block"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                // 🍔 Hamburger icon
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="black"
                  strokeWidth="2"
                  className="w-8 h-7 hidden lg:block"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </div>
            <SearchNav />
          </div>
          <DropdownsNav showed={show} />
        </div>
        <div className="flex pt-2 pb-1 lg:hidden justify-center items-center gap-1.5">
          <svg
            className="w-4 h-4"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 44 44"
            fill="none"
          >
            <path
              d="M15.5832 24.75H13.7498L6.4165 32.0833V24.75H2.74984C2.26361 24.75 1.79729 24.5569 1.45347 24.213C1.10966 23.8692 0.916504 23.4029 0.916504 22.9167V2.75001C0.916504 2.26377 1.10966 1.79746 1.45347 1.45364C1.79729 1.10983 2.26361 0.916672 2.74984 0.916672H33.9165C34.4027 0.916672 34.869 1.10983 35.2129 1.45364C35.5567 1.79746 35.7498 2.26377 35.7498 2.75001V13.75"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            ></path>{" "}
            <path
              d="M19.25 33.9167C19.25 34.4029 19.4432 34.8692 19.787 35.213C20.1308 35.5569 20.5971 35.75 21.0833 35.75H31.1667L39.4167 43.0833V35.75H41.25C41.7362 35.75 42.2025 35.5569 42.5464 35.213C42.8902 34.8692 43.0833 34.4029 43.0833 33.9167V19.25C43.0833 18.7638 42.8902 18.2975 42.5464 17.9536C42.2025 17.6098 41.7362 17.4167 41.25 17.4167H21.0833C20.5971 17.4167 20.1308 17.6098 19.787 17.9536C19.4432 18.2975 19.25 18.7638 19.25 19.25V33.9167Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            ></path>{" "}
          </svg>

          <span className="font-bold text-sm">+971 58 512 1105</span>
          <p className="font-medium text-sm">info@greensouq.ae</p>
        </div>
      </header>
      <div className="lg:hidden" style={{ zIndex: 100 }}>
        <SidebarMenu show={show} setShow={setShow} />
      </div>
    </>
  );
}

export default Header;
