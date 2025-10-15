// 'use client' is not needed here as it doesn't use hooks or browser APIs
import React from "react";

export default function PortfolioOverviewSection() {
  return (
    <section className="relative bg-white py-16 lg:py-24">
      {/* Desktop Layout */}
      <div className="hidden lg:block relative h-[1117px] max-w-[1728px] mx-auto">
        <svg
          className="absolute"
          style={{
            width: "2925px",
            height: "283px",
            left: "-930px",
            top: "-65px",
          }}
          viewBox="0 0 1728 219"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M1675.25 -54.9788C1780.37 -61.7905 1860.21 -65.9577 1913.77 -63.1382C1940.55 -61.728 1960.71 -58.5718 1974.16 -53.1535C1980.88 -50.4458 1985.89 -47.1862 1989.22 -43.3277C1992.54 -39.4798 1994.2 -35.0156 1994.2 -29.8454C1994.19 12.1386 1956.3 74.0375 1817.24 125.442C1678.21 176.836 1438.21 217.663 1034.42 217.596C630.641 217.528 139.564 176.58 -250.566 125.071C-445.63 99.3156 -615.447 70.9219 -736.491 43.6798C-797.016 30.0581 -845.33 16.7281 -878.503 4.16582C-895.093 -2.11653 -907.872 -8.19771 -916.494 -14.0134C-920.804 -16.9212 -924.055 -19.7499 -926.225 -22.4867C-928.393 -25.2226 -929.459 -27.8377 -929.459 -30.3339C-929.458 -35.369 -926.224 -39.8145 -919.705 -43.7112C-913.188 -47.607 -903.486 -50.8897 -890.789 -53.6077C-865.403 -59.042 -828.209 -62.1902 -781.014 -63.5884C-686.632 -66.3844 -552.368 -62.1788 -392.847 -55.3233C-73.8186 -41.6129 346.189 -17.3053 750.014 -17.2379C1153.84 -17.1704 1465.04 -41.3567 1675.25 -54.9788Z"
            fill="#990000"
            fillOpacity="0.11"
            stroke="#BD1842"
          />
        </svg>

        <div
          className="absolute flex items-center gap-5"
          style={{ left: "526px", top: "107px" }}
        >
          <h2 className="text-portfolio-primary font-poppins text-[46px] font-normal">
            PORTFOLIO OVERVIEW
          </h2>
          <div className="font-poppins text-[36px]">
            <span className="font-bold">7</span> Projects
          </div>
        </div>

        {/* Project cards (positions preserved) */}
        <div
          className="absolute flex flex-col items-center gap-[30px]"
          style={{ left: "250px", top: "361px", width: "260px" }}
        >
          <svg
            width="36"
            height="33"
            viewBox="0 0 36 33"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="absolute -top-[45px]"
          >
            <path
              d="M18 0L22.0413 12.4377H35.119L24.5389 20.1246L28.5801 32.5623L18 24.8754L7.41987 32.5623L11.4611 20.1246L0.880983 12.4377H13.9587L18 0Z"
              fill="#BD1842"
            />
          </svg>
          <div
            className="text-portfolio-primary text-center font-bold text-[66px]"
            style={{ fontFamily: "Impact, sans-serif" }}
          >
            01
          </div>
          <div className="flex flex-col items-center gap-3">
            <div
              className="text-portfolio-primary text-center font-bold text-2xl"
              style={{ fontFamily: "Impact, sans-serif" }}
            >
              DAOit
            </div>
            <p
              className="text-[#424242] text-center text-xl"
              style={{ fontFamily: "Georgia, serif" }}
            >
              Decentralized school governance platform (pilot across 6 schools).
            </p>
          </div>
        </div>

        <div
          className="absolute flex flex-col items-center gap-[30px]"
          style={{ left: "657px", top: "361px", width: "355px" }}
        >
          <svg
            width="36"
            height="33"
            viewBox="0 0 36 33"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="absolute -top-[45px]"
          >
            <path
              d="M18 0L22.0413 12.4377H35.119L24.5389 20.1246L28.5801 32.5623L18 24.8754L7.41987 32.5623L11.4611 20.1246L0.880983 12.4377H13.9587L18 0Z"
              fill="#BD1842"
            />
          </svg>
          <div
            className="text-center font-bold text-[66px]"
            style={{
              fontFamily: "Impact, sans-serif",
              color: "rgba(153,0,0,0.5)",
            }}
          >
            02
          </div>
          <div className="flex flex-col items-center gap-3">
            <div
              className="text-portfolio-primary text-center font-bold text-2xl"
              style={{ fontFamily: "Impact, sans-serif" }}
            >
              CPI White Paper
            </div>
            <p
              className="text-[#424242] text-center text-xl"
              style={{ fontFamily: "Georgia, serif" }}
            >
              Instructional design & knowledge product for workforce
              mental‑health training.
            </p>
          </div>
        </div>

        <div
          className="absolute flex flex-col items-center gap-[30px]"
          style={{ left: "1122px", top: "361px", width: "355px" }}
        >
          <svg
            width="36"
            height="33"
            viewBox="0 0 36 33"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="absolute -top-[45px]"
          >
            <path
              d="M18 0L22.0413 12.4377H35.119L24.5389 20.1246L28.5801 32.5623L18 24.8754L7.41987 32.5623L11.4611 20.1246L0.880983 12.4377H13.9587L18 0Z"
              fill="#BD1842"
            />
          </svg>
          <div
            className="text-center font-bold text-[66px]"
            style={{
              fontFamily: "Impact, sans-serif",
              color: "rgba(153,0,0,0.3)",
            }}
          >
            03
          </div>
          <div className="flex flex-col items-center gap-3">
            <div
              className="text-portfolio-primary text-center font-bold text-2xl"
              style={{ fontFamily: "Impact, sans-serif" }}
            >
              ExxonMobil ID Training
            </div>
            <p
              className="text-black text-center text-xl"
              style={{ fontFamily: "Georgia, serif" }}
            >
              Corporate workshop on instructional design for internal teams.
            </p>
          </div>
        </div>

        <div
          className="absolute flex flex-col items-center gap-[30px]"
          style={{ left: "180px", top: "633px", width: "260px" }}
        >
          <svg
            width="36"
            height="33"
            viewBox="0 0 36 33"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="absolute -top-[45px]"
          >
            <path
              d="M18 0L22.0413 12.4377H35.119L24.5389 20.1246L28.5801 32.5623L18 24.8754L7.41987 32.5623L11.4611 20.1246L0.880983 12.4377H13.9587L18 0Z"
              fill="#BD1842"
            />
          </svg>
          <div
            className="text-center font-bold text-[66px]"
            style={{
              fontFamily: "Impact, sans-serif",
              color: "rgba(153,0,0,0.4)",
            }}
          >
            04
          </div>
          <div className="flex flex-col items-center gap-3">
            <div
              className="text-portfolio-primary text-center font-bold text-2xl"
              style={{ fontFamily: "Impact, sans-serif" }}
            >
              KBM Core Curriculum
            </div>
            <p
              className="text-black text-center text-xl"
              style={{ fontFamily: "Georgia, serif" }}
            >
              AI Basics for interns + Blockchain foundations for learners
              (virtual and in-person training)
            </p>
          </div>
        </div>

        <div
          className="absolute flex flex-col items-center gap-[30px]"
          style={{ left: "734px", top: "633px", width: "260px" }}
        >
          <svg
            width="36"
            height="33"
            viewBox="0 0 36 33"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="absolute -top-[45px]"
          >
            <path
              d="M18 0L22.0413 12.4377H35.119L24.5389 20.1246L28.5801 32.5623L18 24.8754L7.41987 32.5623L11.4611 20.1246L0.880983 12.4377H13.9587L18 0Z"
              fill="#BD1842"
            />
          </svg>
          <div
            className="text-center font-bold text-[66px]"
            style={{
              fontFamily: "Impact, sans-serif",
              color: "rgba(153,0,0,0.7)",
            }}
          >
            05
          </div>
          <div className="flex flex-col items-center gap-3">
            <div
              className="text-portfolio-primary text-center font-bold text-2xl"
              style={{ fontFamily: "Impact, sans-serif" }}
            >
              Wearable Musical‑Instrument Jacket
            </div>
            <p
              className="text-black text-center text-xl"
              style={{ fontFamily: "Georgia, serif" }}
            >
              Storyboard & learning design using sound mapping for underserved
              schools.
            </p>
          </div>
        </div>

        <div
          className="absolute flex flex-col items-center gap-[30px]"
          style={{ left: "1277px", top: "633px", width: "260px" }}
        >
          <svg
            width="36"
            height="33"
            viewBox="0 0 36 33"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="absolute -top-[45px]"
          >
            <path
              d="M18 0L22.0413 12.4377H35.119L24.5389 20.1246L28.5801 32.5623L18 24.8754L7.41987 32.5623L11.4611 20.1246L0.880983 12.4377H13.9587L18 0Z"
              fill="#BD1842"
            />
          </svg>
          <div
            className="text-center font-bold text-[66px]"
            style={{
              fontFamily: "Impact, sans-serif",
              color: "rgba(153,0,0,0.5)",
            }}
          >
            06
          </div>
          <div className="flex flex-col items-center gap-3">
            <div
              className="text-portfolio-primary text-center font-bold text-2xl"
              style={{ fontFamily: "Impact, sans-serif" }}
            >
              Group Facilitation Playbook
            </div>
            <p
              className="text-black text-center text-xl"
              style={{ fontFamily: "Georgia, serif" }}
            >
              Step‑by‑step guide for building & nurturing groups and culture in
              organizations.
            </p>
          </div>
        </div>
      </div>

      {/* Tablet/Mobile Layout */}
      <div className="lg:hidden px-6 max-w-6xl mx-auto">
        <div className="relative mb-12">
          <div className="h-20 bg-gradient-to-b from-[rgba(153,0,0,0.11)] to-transparent rounded-t-[100%]" />
        </div>

        <div className="text-center mb-12">
          <h2 className="text-portfolio-primary font-poppins text-3xl md:text-4xl font-normal mb-4">
            PORTFOLIO OVERVIEW
          </h2>
          <div className="font-poppins text-2xl md:text-3xl">
            <span className="font-bold">7</span> Projects
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {["01", "02", "03", "04", "05", "06"].map((num, i) => (
            <div key={num} className="flex flex-col items-center gap-6">
              <svg
                width="28"
                height="26"
                viewBox="0 0 36 33"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M18 0L22.0413 12.4377H35.119L24.5389 20.1246L28.5801 32.5623L18 24.8754L7.41987 32.5623L11.4611 20.1246L0.880983 12.4377H13.9587L18 0Z"
                  fill="#BD1842"
                />
              </svg>
              <div
                className="text-center font-bold text-5xl"
                style={{
                  fontFamily: "Impact, sans-serif",
                  color:
                    i === 1
                      ? "rgba(153,0,0,0.5)"
                      : i === 2
                        ? "rgba(153,0,0,0.3)"
                        : i === 3
                          ? "rgba(153,0,0,0.4)"
                          : i === 4
                            ? "rgba(153,0,0,0.7)"
                            : i === 5
                              ? "rgba(153,0,0,0.5)"
                              : "#BD1842",
                }}
              >
                {num}
              </div>
              <div
                className="text-portfolio-primary text-center font-bold text-xl"
                style={{ fontFamily: "Impact, sans-serif" }}
              >
                {
                  [
                    "DAOit",
                    "CPI White Paper",
                    "ExxonMobil ID Training",
                    "KBM Core Curriculum",
                    "Wearable Musical‑Instrument Jacket",
                    "Group Facilitation Playbook",
                  ][i]
                }
              </div>
              <p
                className="text-center"
                style={{ fontFamily: "Georgia, serif" }}
              >
                {
                  [
                    "Decentralized school governance platform (pilot across 6 schools).",
                    "Instructional design & knowledge product for workforce mental‑health training.",
                    "Corporate workshop on instructional design for internal teams.",
                    "AI Basics for interns + Blockchain foundations for learners (virtual and in-person training)",
                    "Storyboard & learning design using sound mapping for underserved schools.",
                    "Step‑by‑step guide for building & nurturing groups and culture in organizations.",
                  ][i]
                }
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}