// 'use client' is not strictly necessary here unless you plan to add hooks later,
// as it's a purely presentational component. It will be rendered on the client
// because its parent, app/portfolio/page.tsx, is a Client Component.

import React from "react";
import Image from "next/image"; // Import the Next.js Image component

export default function AboutSection() {
  return (
    <section className="relative bg-white py-16 lg:py-24">
      {/* Desktop Layout */}
      <div className="hidden lg:block relative h-[1117px] max-w-[1728px] mx-auto">
        {/* Original img tag */}
        {/* <img
          src="https://api.builder.io/api/v1/image/assets/TEMP/92e2648e6254ab2728aa0d05f96c16b68f1c638e?width=3234"
          alt=""
          className="absolute rounded-[20px]"
          style={{
            width: "1617px",
            height: "994px",
            left: "32px",
            top: "91px",
          }}
        /> */}
        <Image // Replaced with next/image
          src="https://api.builder.io/api/v1/image/assets/TEMP/92e2648e6254ab2728aa0d05f96c16b68f1c638e?width=3234"
          alt="Decorative background image" // Added a more descriptive alt text
          className="absolute rounded-[20px]"
          style={{ // Inline styles are passed to the Image component
            left: "32px",
            top: "91px",
          }}
          width={1617} // Explicit width required by next/image
          height={994} // Explicit height required by next/image
          // layout="fixed" // Or "responsive", "fill", "intrinsic" - "fixed" aligns with original usage
          // The 'style' prop might override layout for positioning, so ensure it behaves as expected.
          // For absolute positioning, 'layout="raw"' might be considered in newer Next.js versions
          // if you want full control, but fixed/responsive usually work fine with absolute parents.
          // If you experience layout shifts, consider `layout="fill"` within a positioned parent,
          // and then applying the width/height via CSS. For now, fixed is a direct translation.
        />

        <h2
          className="absolute text-portfolio-primary"
          style={{
            fontFamily: "Impact, sans-serif",
            fontSize: "46px",
            fontWeight: 400,
            left: "80px",
            top: "157px",
          }}
        >
          About Me
        </h2>

        <div
          className="absolute text-black text-justify"
          style={{
            fontFamily: "Georgia, serif",
            fontSize: "24px",
            lineHeight: "normal",
            width: "692px",
            left: "80px",
            top: "248px",
          }}
        >
          EdTech Educator, Project & Community Education Lead, and founder of
          KnowtheBlocks Maven (KBM). I design learning ecosystems that empower
          learners in school systems and corporate organizations, extending
          learning beyond classroom walls.
          <br />
          <br />
          My practice blends constructionist design, culturally responsive
          pedagogy, and group facilitation to build community, widen inclusion,
          and deliver real-world outcomes.
          <br />
          <br />
          Through DAOit, I support community participation and shared ownership
          in education, helping learners, families, and educators co-create
          solutions anywhere learning happens.
        </div>

        <svg
          className="absolute"
          style={{ width: "91px", height: "86px", left: "718px", top: "523px" }}
          viewBox="0 0 92 87"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M91 0V86H-2.80887e-06" stroke="black" />
        </svg>

        <svg
          className="absolute"
          style={{ width: "100px", height: "77px", left: "84px", top: "674px" }}
          viewBox="0 0 101 78"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M1 78V1H101" stroke="black" />
        </svg>

        <div
          className="absolute text-black text-justify"
          style={{
            fontFamily: "Georgia, serif",
            fontSize: "24px",
            lineHeight: "normal",
            width: "655px",
            left: "117px",
            top: "706px",
          }}
        >
          <span className="font-bold">Focus areas:</span>
          <br />
          <br />
          Learning experience (LX) design, curriculum & assessment, project &
          program management, community engagement & partnerships, inclusive
          out-of-school/extended learning, youth voice & co-creation, data
          strategy & continuous improvement, AI & blockchain literacy, group
          culture design.
        </div>

        <div
          className="absolute"
          style={{
            width: "595px",
            height: "593px",
            left: "998px",
            top: "270px",
          }}
        >
          <div className="absolute w-[282px] h-[282px] bg-[rgba(153,0,0,0.21)] left-0 top-0" />
          <div className="absolute w-[282px] h-[282px] bg-[rgba(153,0,0,0.21)] left-0 top-[311px]" />
          <div className="absolute w-[282px] h-[282px] bg-[rgba(153,0,0,0.21)] left-[313px] top-0" />
          <div className="absolute w-[282px] h-[282px] bg-[rgba(153,0,0,0.21)] left-[313px] top-[311px]" />

          {/* Original img tag */}
          {/* <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/fa83a3c2ad160e21cae5e8af1536fae8288ca3d9?width=1064"
            alt="Profile"
            className="absolute"
            style={{
              width: "532px",
              height: "532px",
              left: "37px",
              top: "34px",
            }}
          /> */}
          <Image // Replaced with next/image
            src="https://api.builder.io/api/v1/image/assets/TEMP/fa83a3c2ad160e21cae5e8af1536fae8288ca3d9?width=1064"
            alt="Professional profile image" // More descriptive alt text
            className="absolute"
            style={{ // Inline styles are passed to the Image component
              left: "37px",
              top: "34px",
            }}
            width={532} // Explicit width required by next/image
            height={532} // Explicit height required by next/image
            // layout="fixed" // As above, fixed is a direct translation
          />
        </div>
      </div>

      {/* Tablet/Mobile Layout */}
      <div className="lg:hidden px-6 md:px-12 max-w-6xl mx-auto">
        <h2
          className="text-portfolio-primary text-4xl md:text-5xl font-bold mb-8"
          style={{ fontFamily: "Impact, sans-serif" }}
        >
          About Me
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6" style={{ fontFamily: "Georgia, serif" }}>
            <p className="text-lg md:text-xl text-justify">
              EdTech Educator, Project & Community Education Lead, and founder
              of KnowtheBlocks Maven (KBM). I design learning ecosystems that
              empower learners in school systems and corporate organizations,
              extending learning beyond classroom walls.
            </p>
            <p className="text-lg md:text-xl text-justify">
              My practice blends constructionist design, culturally responsive
              pedagogy, and group facilitation to build community, widen
              inclusion, and deliver real-world outcomes.
            </p>
            <p className="text-lg md:text-xl text-justify">
              Through DAOit, I support community participation and shared
              ownership in education, helping learners, families, and educators
              co-create solutions anywhere learning happens.
            </p>
            <div className="pt-4">
              <p className="text-lg md:text-xl text-justify">
                <span className="font-bold">Focus areas:</span>
                <br />
                <br />
                Learning experience (LX) design, curriculum & assessment,
                project & program management, community engagement &
                partnerships, inclusive out-of-school/extended learning, youth
                voice & co-creation, data strategy & continuous improvement, AI
                & blockchain literacy, group culture design.
              </p>
            </div>
          </div>

          <div className="relative w-full max-w-[400px] mx-auto">
            <div className="relative aspect-square">
              <div className="grid grid-cols-2 gap-4 w-full h-full">
                <div className="bg-[rgba(153,0,0,0.21)]" />
                <div className="bg-[rgba(153,0,0,0.21)]" />
                <div className="bg-[rgba(153,0,0,0.21)]" />
                <div className="bg-[rgba(153,0,0,0.21)]" />
              </div>
              {/* Original img tag */}
              {/* <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/fa83a3c2ad160e21cae5e8af1536fae8288ca3d9?width=1064"
                alt="Profile"
                className="absolute inset-[10%] w-[80%] h-[80%] object-cover"
              /> */}
              <Image // Replaced with next/image
                src="https://api.builder.io/api/v1/image/assets/TEMP/fa83a3c2ad160e21cae5e8af1536fae8288ca3d9?width=1064"
                alt="Profile image" // Descriptive alt text
                className="absolute inset-[10%] w-[80%] h-[80%] object-cover"
                width={1064} // Use original image's intrinsic width (or desired display width)
                height={1064} // Use original image's intrinsic height (or desired display height)
                // layout="fill" // If you want it to fill the parent, and use CSS for sizing
                // If using 'layout="fill"', you don't need width/height props, but the parent
                // needs `position: relative` and explicit width/height.
                // Given `inset-[10%] w-[80%] h-[80%]`, `layout="fill"` might be the best choice here
                // but requires testing. For now, using explicit width/height with current style seems fine.
                // Let's go with fill for the mobile/tablet section for better responsiveness
                // as its parent has an aspect-square.
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}