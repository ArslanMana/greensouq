"use client";
import React, { useRef, useLayoutEffect, useState, useEffect } from "react";
import Product from "./Product";
import Link from "next/link";
function SliderParent() {
  const [key, setKey] = useState(Math.random());
  useEffect(() => {
    function handleResize() {
      setKey(() => Math.random());
    }

    handleResize();

    // ✅ Attach listener
    window.addEventListener("resize", handleResize);

    // ✅ Clean up on unmount
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);
  return <Slider key={key} />;
}

function Slider() {
  const sliderRef = useRef(null);
  const leftBtn = useRef(null);
  const rightBtn = useRef(null);
  const [array, setArray] = useState(["adsf", "adf", "adfad", "adf", "adfa"]);
  useLayoutEffect(() => {
    function SliderFunction(
      id,
      slidestoshow = 1,
      element = null,
      buttons = null,
      autoplay = false,
      wanted = false
    ) {
      let elem;
      let ref;
      let startX,
        startScrollLeft,
        isDown = false;
      const slider = id ? document.getElementById(id) : element;
      const leftSlides = array.slice(0, slidestoshow || 1);
      const rightSlides = array.slice(-(slidestoshow || 1)).reverse();
      setArray((prev) => {
        return [...leftSlides, ...prev, ...rightSlides];
      });
      const slideWidth = slider.offsetWidth / slidestoshow;
      function mousedown(e) {
        elem = e.target;
        isDown = true;
        startX = e.pageX || e.touches[0].pageX;
        startScrollLeft = slider.scrollLeft;
        slider.classList.add("dragging");
        slider.addEventListener("mousemove", mousemove);
        slider.addEventListener("touchmove", mousemove);
      }
      function mousemove(e) {
        e.preventDefault();
        if (!isDown) return;
        const x = e.pageX || e.touches[0].pageX;
        slider.scrollLeft = startScrollLeft - (x - startX);
      }
      function mouseup(e) {
        if (!isDown) return;
        isDown = false;
        slider.classList.remove("dragging");
        slider.removeEventListener("mousemove", mousemove);
        slider.removeEventListener("touchmove", mousemove);
        const scrollLeft = slider.scrollLeft;
        const endX = e.pageX;
        const distance = endX - startX;
        let index;
        if (Math.abs(distance) > slideWidth / 4) {
          if (distance < 0) {
            index = Math.floor(scrollLeft / slideWidth) + 1;
          } else {
            index = Math.ceil(scrollLeft / slideWidth) - 1;
          }
        } else {
          index = Math.round(scrollLeft / slideWidth);
        }

        if (Math.abs(distance) < 20) {
          clearTimeout(ref);
          ref = setTimeout(() => {
            const clickable = elem.closest("button, a , label");
            if (clickable) {
              clickable.dispatchEvent(
                new MouseEvent("click", { bubbles: true })
              );
            }
          }, 100);
        }
        slider.scrollTo({
          left: index * slideWidth,
          behavior: "smooth",
        });
      }
      slider.classList.add("no-transtion");
      slider.scrollLeft = slider.offsetWidth;
      slider.classList.remove("no-transtion");

      const infiniteScroll = () => {
        if (slider.scrollLeft === 0) {
          slider.classList.add("no-transtion");
          slider.scrollLeft = slider.scrollWidth - 2 * slider.offsetWidth;
          slider.classList.remove("no-transtion");
        } else if (
          Math.ceil(slider.scrollLeft) ===
          slider.scrollWidth - slider.offsetWidth
        ) {
          slider.classList.add("no-transtion");
          slider.scrollLeft = slider.offsetWidth;
          slider.classList.remove("no-transtion");
        }
      };
      slider.addEventListener("scroll", infiniteScroll);
      if ((!element && buttons == null) || wanted == true) {
        slider.addEventListener("mousedown", mousedown);
        document.addEventListener("mouseup", mouseup);
      }
      if (buttons) {
        function moveSlide(slideWidth, btn) {
          btn.disabled = true;
          slider.scrollLeft += slideWidth;
          setTimeout(() => {
            let parent = btn.closest(".slide_");
            if (parent) {
              let attr = parent.dataset.samebase;
              const sameSlides = document.querySelectorAll(
                `[data-samebase='${attr}']`
              );

              sameSlides.forEach((slide) => {
                const targetSlider = slide.querySelector(".slider");

                // 👉 skip the one that already moved
                if (targetSlider === slider) return;

                targetSlider.scrollLeft += slideWidth;
              });
            }

            btn.disabled = false;
          }, 400);
        }
        buttons[0].addEventListener("click", () =>
          moveSlide(-slideWidth, buttons[0])
        );
        buttons[1].addEventListener("click", () =>
          moveSlide(slideWidth, buttons[1])
        );
      }
      if (autoplay) {
        setInterval(() => {
          slider.scrollLeft += slideWidth;
        }, 4000);
      }
    }
    function getSlidesToShow() {
      const width = window.innerWidth;

      if (width >= 1280) return 5; // xl -> w-1/5
      if (width >= 1024) return 4; // lg -> w-1/4
      if (width >= 768) return 3; // md -> w-1/3
      if (width >= 640) return 2; // sm -> w-1/2
      return 1; // default -> w-full
    }
    SliderFunction(
      null,
      getSlidesToShow(),
      sliderRef.current,
      [leftBtn.current, rightBtn.current],
      false,
      true
    );
  }, []);
  return (
    <div className=" mt-16">
      <h2 className="text-2xl mb-8  text-[#000] text-center">New Arrivals</h2>
      <div className="relative">
        <div
          ref={sliderRef}
          className="slider pb-20 flex -ml-2 overflow-hidden"
        >
          {array.map((e, index) => {
            return (
              <div
                key={e + index}
                className="slide shrink-0 w-full sm:w-1/2  md:w-1/3 lg:w-1/4 xl:w-1/5 px-2"
              >
                <Product />
              </div>
            );
          })}
        </div>

        <button
          ref={leftBtn}
          className="absolute top-1/2 left-0 shadow-xl z-20 -translate-y-1/2 bg-white/80 text-black p-3 rounded-full hover:bg-white/100 transition "
          aria-label="Previous"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>

        <button
          ref={rightBtn}
          className="absolute top-1/2 right-0 z-20 -translate-y-1/2 bg-white/80 text-black p-3 rounded-full  hover:bg-white/100 transition shadow-xl"
          aria-label="Next"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>
      <div className="flex justify-center -mt-20">
        <Link
          href={""}
          className="bg-black w-fit mt-6  text-white px-5 py-2.5 rounded hover:text-white/90 transition"
        >
          Shop Collection
        </Link>
      </div>
    </div>
  );
}

export default SliderParent;
