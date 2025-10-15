import React from "react";
import Image from "next/image";
import Slider from "../ui/Slider";

export default function CPIWhitePaperSection() {
  return (
    <section className="relative bg-white py-16 lg:py-24">
      <div className="max-w-[1728px] mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-portfolio-primary font-poppins text-4xl md:text-5xl font-normal mb-4">
            Featured Project: CPI White Paper
          </h2>
          <p
            className="text-2xl md:text-3xl"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Strategic selection framework for mental health workforce training
          </p>
        </div>

        <Slider>
          {/* Slide 1: Context, Problem, Role, Stakeholders, Process */}
          <div className="relative">
            <div className="bg-white border-l-[19px] border-r-[19px] border-[rgba(153,0,0,0.5)] rounded-lg p-8 md:p-12">
              <div className="text-center mb-8">
                <h3 className="text-portfolio-primary font-poppins text-3xl md:text-4xl mb-4">
                  Strategic Selection Of Delivery Modes For Mental Health Workforce Training
                </h3>
                <p
                  className="text-xl md:text-2xl"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  Center For Practice For Innovation New York
                </p>
              </div>

              <div className="absolute left-12 top-0 w-[121px] h-[189px] bg-portfolio-primary flex items-center justify-center">
                <span
                  className="text-white text-6xl font-bold"
                  style={{ fontFamily: "Impact, sans-serif" }}
                >
                  02
                </span>
              </div>

              <div className="grid lg:grid-cols-2 gap-8 mb-8">
                {/* Left Column - Images */}
                <div className="space-y-4">
                  <div className="relative w-full aspect-video rounded-[23px] overflow-hidden">
                    <Image
                      src="https://api.builder.io/api/v1/image/assets/TEMP/de6dda36abb16b5a34cea9d5e55b284ef123773a?width=1470"
                      alt="CPI Training Overview"
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                  <div className="relative w-full aspect-video rounded-[23px] overflow-hidden">
                    <Image
                      src="https://api.builder.io/api/v1/image/assets/TEMP/596f5e6d4a17f93e1703265a50972f6eac556950?width=1032"
                      alt="Mental Health Training"
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                </div>

                {/* Right Column - Text Content */}
                <div className="space-y-6" style={{ fontFamily: "Georgia, serif" }}>
                  <div>
                    <h4
                      className="text-portfolio-primary text-2xl md:text-3xl font-bold mb-3"
                      style={{ fontFamily: "Britannic Bold, Impact, sans-serif" }}
                    >
                      Context
                    </h4>
                    <p className="text-[#424242] text-justify text-lg md:text-xl">
                      Commissioned by the Center for Practice Innovations (CPI), this white paper guides the
                      strategic use of instructional delivery modes—ILT, VILT, hybrid, and self-paced—for scalable
                      mental health workforce training across New York State agencies.
                    </p>
                  </div>

                  <div>
                    <h4
                      className="text-portfolio-primary text-2xl md:text-3xl font-bold mb-3"
                      style={{ fontFamily: "Britannic Bold, Impact, sans-serif" }}
                    >
                      Problem
                    </h4>
                    <p className="text-[#424242] text-justify text-lg md:text-xl">
                      CPI needed a research-based yet accessible decision framework to select training modalities
                      that maintain pedagogical quality, cost-efficiency, and learner equity while scaling state-wide
                      programs.
                    </p>
                  </div>

                  <div>
                    <h4
                      className="text-portfolio-primary text-2xl md:text-3xl font-bold mb-3"
                      style={{ fontFamily: "Britannic Bold, Impact, sans-serif" }}
                    >
                      My Role
                    </h4>
                    <p className="text-[#424242] text-justify text-lg md:text-xl">
                      Lead author and instructional designer — literature synthesis, comparative analysis, multilevel
                      framework design, evaluation plan, and executive brief.
                    </p>
                  </div>

                  <div>
                    <h4
                      className="text-portfolio-primary text-2xl md:text-3xl font-bold mb-3"
                      style={{ fontFamily: "Britannic Bold, Impact, sans-serif" }}
                    >
                      Stakeholders
                    </h4>
                    <p className="text-[#424242] text-justify text-lg md:text-xl">
                      CPI leadership and program managers, ID team, facilitators, frontline clinicians, and partner
                      agencies
                    </p>
                  </div>
                </div>
              </div>

              {/* Process Section */}
              <div className="bg-gradient-to-b from-portfolio-primary to-[#570B1E] text-white p-8 rounded-lg">
                <div className="flex flex-col md:flex-row gap-8 items-center">
                  <div className="relative w-full md:w-1/3 aspect-video">
                    <Image
                      src="https://api.builder.io/api/v1/image/assets/TEMP/36bd4ed51277a297b923f666c789fd66a5855796?width=908"
                      alt="Agile Development Process"
                      fill
                      className="object-contain"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="flex-1">
                    <h4
                      className="text-3xl font-bold mb-4"
                      style={{ fontFamily: "Britannic Bold, Impact, sans-serif" }}
                    >
                      Process
                    </h4>
                    <p className="text-justify text-lg md:text-xl" style={{ fontFamily: "Georgia, serif" }}>
                      Conducted comparative review of ILT / VILT / Hybrid / Asynch (use cases, risks, costs, equity).
                      Designed a 4‑level decision framework: (1) Learning objectives, (2) Content & context, (3)
                      Implementation planning, (4) Continuous evaluation with balanced scorecards. Authored specialized
                      VILT guidance (session cadence, engagement every 5–7 minutes, role design, accessibility)
                      Produced one‑page modality sheets for ILT, VILT, Self‑Paced eLearning, Quick Reference Guides,
                      and Learner Communities.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Slide 2: Three Framework Diagrams */}
          <div className="relative">
            <div className="bg-white border-l-[19px] border-r-[19px] border-[rgba(153,0,0,0.5)] rounded-lg p-8 md:p-12">
              <div className="text-center mb-8">
                <h3 className="text-portfolio-primary font-poppins text-3xl md:text-4xl mb-4">
                  Strategic Selection Of Delivery Modes For Mental Health Workforce Training
                </h3>
                <p
                  className="text-xl md:text-2xl"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  Center For Practice For Innovation New York
                </p>
              </div>

              <div
                className="absolute left-12 top-0 text-[157px] leading-none"
                style={{
                  fontFamily: "Impact, sans-serif",
                  color: "rgba(189,24,66,0.26)",
                }}
              >
                02
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {/* Framework 1: Learning Objective Assessment */}
                <div className="bg-portfolio-primary text-white p-6 rounded-lg">
                  <div className="bg-[#303030] p-4 rounded-lg mb-6">
                    <h4 className="text-xl md:text-2xl font-bold text-center" style={{ fontFamily: "Britannic Bold, Impact, sans-serif" }}>
                      Learning Objective Assessment
                    </h4>
                    <p className="text-sm text-center mt-2" style={{ fontFamily: "Georgia, serif" }}>
                      Start with WHY: Defining Clear Learning Goals to Select Delivery Mode
                    </p>
                  </div>

                  <div className="space-y-4 text-xs" style={{ fontFamily: "Georgia, serif" }}>
                    <div className="border border-white rounded-lg p-3 text-center">
                      <p>CPI's Mission: Deliver scalable, effective professional development for mental health services across NY State</p>
                    </div>
                    <div className="border border-white rounded-lg p-3 text-center">
                      <p>Use learning taxonomies (e.g. Bloom's) to align delivery mode with learning goals</p>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="border border-white rounded-lg p-3 text-center">
                        <p className="font-bold">Knowledge Acquisition</p>
                        <p className="mt-1">Asynchronous Modules + VILT for complex topic</p>
                      </div>
                      <div className="border border-white rounded-lg p-3 text-center">
                        <p className="font-bold">Synthesis/Evaluation</p>
                        <p className="mt-1">In-Person/Hybrid Advanced Practice Intensives</p>
                      </div>
                    </div>
                    <div className="border border-white rounded-lg p-3 text-center">
                      <p className="font-bold">Application/Analysis</p>
                      <p className="mt-1">VILT Small Groups, Hybrid Workshops</p>
                    </div>
                    <div className="bg-[#303030] p-3 rounded-lg text-center">
                      <p>The learning objective dictates the delivery method, NOT convenience.</p>
                    </div>
                  </div>
                </div>

                {/* Framework 2: Form of Delivery */}
                <div className="bg-portfolio-primary text-white p-6 rounded-lg">
                  <div className="bg-[#303030] p-4 rounded-lg mb-6">
                    <h4 className="text-xl md:text-2xl font-bold text-center" style={{ fontFamily: "Britannic Bold, Impact, sans-serif" }}>
                      Framework for Choosing a Form of Delivery FOR Learning
                    </h4>
                  </div>

                  <div className="space-y-3 text-xs" style={{ fontFamily: "Georgia, serif" }}>
                    <div className="border border-white rounded-lg p-2 text-center">
                      <p>Level 1: Learning Objective Assessment</p>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <div className="border border-white rounded-lg p-2 text-center">
                        <p className="text-[8px]">Knowledge Acquisition</p>
                        <p className="text-[8px] mt-1">Asynchronous + VILT for complex topics</p>
                      </div>
                      <div className="border border-white rounded-lg p-2 text-center">
                        <p className="text-[8px]">Application & Analysis</p>
                        <p className="text-[8px] mt-1">VILT Small Groups + Hybrid for hands-on practice</p>
                      </div>
                      <div className="border border-white rounded-lg p-2 text-center">
                        <p className="text-[8px]">Synthesis & Evaluation</p>
                        <p className="text-[8px] mt-1">In-Person/Hybrid advanced skills integration</p>
                      </div>
                    </div>
                    <div className="border border-white rounded-lg p-2 text-center">
                      <p>Level 2: Content & Context Analysis</p>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <div className="border border-white rounded-lg p-2 text-center">
                        <p className="text-[8px]">Content Characteristics</p>
                        <p className="text-[8px] mt-1">Cognitive complexity? Physical skills?</p>
                      </div>
                      <div className="border border-white rounded-lg p-2 text-center">
                        <p className="text-[8px]">Learner Context</p>
                        <p className="text-[8px] mt-1">Tech access? Geography? Preferences?</p>
                      </div>
                      <div className="border border-white rounded-lg p-2 text-center">
                        <p className="text-[8px]">Organizational Context</p>
                        <p className="text-[8px] mt-1">Budget? Infrastructure? Instructor skills?</p>
                      </div>
                    </div>
                    <div className="border border-white rounded-lg p-2 text-center">
                      <p>Level 3: Continuous Evaluation & Refinement</p>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="border border-white rounded-lg p-2 text-center">
                        <p className="text-[8px]">Track Metrics: Engagement, outcomes</p>
                      </div>
                      <div className="border border-white rounded-lg p-2 text-center">
                        <p className="text-[8px]">Regular Refinement: Feedback loops, pilot new ideas</p>
                      </div>
                    </div>
                    <div className="bg-[#303030] p-2 rounded-lg text-center">
                      <p className="text-[10px]">Final Thought: Excellence is a living system, not a one-time event.</p>
                    </div>
                  </div>
                </div>

                {/* Framework 3: Learning Delivery Mode */}
                <div className="bg-portfolio-primary text-white p-6 rounded-lg">
                  <div className="bg-[#303030] p-4 rounded-lg mb-6">
                    <h4 className="text-xl md:text-2xl font-bold text-center" style={{ fontFamily: "Britannic Bold, Impact, sans-serif" }}>
                      Framework for Choosing a Learning Delivery Mode
                    </h4>
                  </div>

                  <div className="space-y-3 text-xs" style={{ fontFamily: "Georgia, serif" }}>
                    <div className="flex gap-2">
                      <div className="border border-white rounded-lg p-2 flex-1 text-center">
                        <p>What is the primary learning objective?</p>
                      </div>
                      <p className="text-[10px] self-center">Match method to learning goal (not just convenience)</p>
                    </div>

                    <div className="border border-white rounded-lg p-3">
                      <p className="text-[9px] text-center">
                        Knowledge acquisition → Asynchronous best for self paced foundation<br />
                        Application/ analysis → VILT / Hybrid for practice-based Skills<br />
                        Synthesis /evaluation → In-Person / Hybrid for advanced skill integration
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <div className="border border-white rounded-lg p-2 flex-1 text-center">
                        <p>Analyze Content & Learner Context</p>
                      </div>
                      <p className="text-[10px] self-center">Feasibility matters as much as ambition</p>
                    </div>

                    <div className="border border-white rounded-lg p-3">
                      <p className="text-[9px]">
                        Is the content complex or sensitive? → Sensitive or complex topics require live interaction.<br />
                        Learners have limited tech access? → Consider in-person pockets.
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <div className="border border-white rounded-lg p-2 flex-1 text-center">
                        <p>Assess Organizational Readiness</p>
                      </div>
                      <p className="text-[10px] self-center">Feasibility matters as much as ambition</p>
                    </div>

                    <div className="border border-white rounded-lg p-3">
                      <p className="text-[9px]">
                        Budget low, staff limited? → Optimize reach with fewer resources.<br />
                        Strong local infrastructure → Allows blending in-person strengths with online flexibility
                      </p>
                    </div>

                    <div className="bg-[#303030] p-3 rounded-lg text-center">
                      <p className="font-bold text-[10px]">Final Selection of Delivery Mode</p>
                      <p className="text-[9px] mt-1">
                        Recommend mode(s) fitting objective + context + feasibility<br />
                        Suggested integrated options (Hybrid and Asynchronous methods)
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Slide 3: Continuous Evaluation Scorecard */}
          <div className="relative">
            <div className="bg-white border-l-[19px] border-r-[19px] border-[rgba(153,0,0,0.5)] rounded-lg p-8 md:p-12">
              <div className="text-center mb-8">
                <h3 className="text-portfolio-primary font-poppins text-3xl md:text-4xl mb-4">
                  Strategic Selection Of Delivery Modes For Mental Health Workforce Training
                </h3>
                <p
                  className="text-xl md:text-2xl"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  Center For Practice For Innovation New York
                </p>
              </div>

              <div
                className="absolute left-12 top-0 text-[157px] leading-none"
                style={{
                  fontFamily: "Impact, sans-serif",
                  color: "rgba(189,24,66,0.26)",
                }}
              >
                02
              </div>

              <div className="bg-[#303030] text-white p-6 rounded-t-lg">
                <h4 className="text-2xl md:text-3xl font-bold text-center" style={{ fontFamily: "Britannic Bold, Impact, sans-serif" }}>
                  Continuous Evaluation Scorecard Template
                </h4>
                <p className="text-center text-sm md:text-base mt-2" style={{ fontFamily: "Britannic Bold, Impact, sans-serif" }}>
                  Center for Practice Innovations (CPI) – Learning Delivery Evaluation
                </p>
              </div>

              <div className="bg-portfolio-primary text-white p-6 rounded-b-lg mb-6 overflow-x-auto">
                <table className="w-full text-[9px] md:text-xs" style={{ fontFamily: "Georgia, serif" }}>
                  <thead>
                    <tr className="border-b border-white">
                      <th className="p-2 text-left">Dimension</th>
                      <th className="p-2 text-left">Key Performance Indicators (KPIs)</th>
                      <th className="p-2 text-left">Data Source</th>
                      <th className="p-2 text-left">Collection Frequency</th>
                      <th className="p-2 text-left">Target/Benchmark</th>
                      <th className="p-2 text-left">Actual Performance</th>
                      <th className="p-2 text-left">Notes/Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white">
                    <tr>
                      <td className="p-2">Efficiency</td>
                      <td className="p-2">Course completion rate (%)</td>
                      <td className="p-2">LMS reports</td>
                      <td className="p-2">End of each module</td>
                      <td className="p-2">≥ 85%</td>
                      <td className="p-2"></td>
                      <td className="p-2"></td>
                    </tr>
                    <tr>
                      <td className="p-2"></td>
                      <td className="p-2">Average time to complete course</td>
                      <td className="p-2">LMS analytics</td>
                      <td className="p-2">Monthly</td>
                      <td className="p-2">≤ planned schedule</td>
                      <td className="p-2"></td>
                      <td className="p-2"></td>
                    </tr>
                    <tr>
                      <td className="p-2"></td>
                      <td className="p-2">Cost per learner trained</td>
                      <td className="p-2">Finance records</td>
                      <td className="p-2">Quarterly</td>
                      <td className="p-2">Budget aligned</td>
                      <td className="p-2"></td>
                      <td className="p-2"></td>
                    </tr>
                    <tr>
                      <td className="p-2">Engagement</td>
                      <td className="p-2">Learner participation rate in discussions (%)</td>
                      <td className="p-2">LMS discussion forum logs</td>
                      <td className="p-2">Weekly</td>
                      <td className="p-2">≥ 70%</td>
                      <td className="p-2"></td>
                      <td className="p-2"></td>
                    </tr>
                    <tr>
                      <td className="p-2"></td>
                      <td className="p-2">Number of interactive sessions attended</td>
                      <td className="p-2">Session attendance logs</td>
                      <td className="p-2">Per session</td>
                      <td className="p-2">100% attendance target</td>
                      <td className="p-2"></td>
                      <td className="p-2"></td>
                    </tr>
                    <tr>
                      <td className="p-2"></td>
                      <td className="p-2">Learner satisfaction score (1-5 scale)</td>
                      <td className="p-2">Survey results</td>
                      <td className="p-2">End of course</td>
                      <td className="p-2">≥ 4</td>
                      <td className="p-2"></td>
                      <td className="p-2"></td>
                    </tr>
                    <tr>
                      <td className="p-2">Outcomes</td>
                      <td className="p-2">Assessment average scores (%)</td>
                      <td className="p-2">Test and quizzes results</td>
                      <td className="p-2">Each assessment</td>
                      <td className="p-2">≥ 80%</td>
                      <td className="p-2"></td>
                      <td className="p-2"></td>
                    </tr>
                    <tr>
                      <td className="p-2"></td>
                      <td className="p-2">Application of skills in practice (%)</td>
                      <td className="p-2">Post-training surveys/interviews</td>
                      <td className="p-2">3 months post-course</td>
                      <td className="p-2">≥ 75%</td>
                      <td className="p-2"></td>
                      <td className="p-2"></td>
                    </tr>
                    <tr>
                      <td className="p-2"></td>
                      <td className="p-2">Improvement in service outcomes</td>
                      <td className="p-2">Organizational reports & feedback</td>
                      <td className="p-2">Quarterly</td>
                      <td className="p-2">Improvement noted</td>
                      <td className="p-2"></td>
                      <td className="p-2"></td>
                    </tr>
                    <tr>
                      <td className="p-2">Stakeholder Feedback</td>
                      <td className="p-2">Facilitator feedback on learner readiness</td>
                      <td className="p-2">Facilitator surveys/interviews</td>
                      <td className="p-2">Monthly</td>
                      <td className="p-2">Positive feedback</td>
                      <td className="p-2"></td>
                      <td className="p-2"></td>
                    </tr>
                    <tr>
                      <td className="p-2"></td>
                      <td className="p-2">Leadership satisfaction with instructional outcomes</td>
                      <td className="p-2">Leadership survey</td>
                      <td className="p-2">Bi-annually</td>
                      <td className="p-2">≥ 4 on satisfaction</td>
                      <td className="p-2"></td>
                      <td className="p-2"></td>
                    </tr>
                    <tr>
                      <td className="p-2"></td>
                      <td className="p-2">Technical support responsiveness</td>
                      <td className="p-2">Support ticket logs</td>
                      <td className="p-2">Monthly</td>
                      <td className="p-2">Response within 24 hrs</td>
                      <td className="p-2"></td>
                      <td className="p-2"></td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="grid md:grid-cols-3 gap-4 mb-6">
                <div className="bg-[#303030] text-white p-4 rounded-lg">
                  <h5 className="font-bold mb-2 text-sm" style={{ fontFamily: "Britannic Bold, Impact, sans-serif" }}>Purpose</h5>
                  <p className="text-xs" style={{ fontFamily: "Georgia, serif" }}>
                    This CPI-endorsed balanced scorecard is designed to support continuous quality improvement of mental health education delivery modes, aligned with CPI's evidence-based frameworks.
                  </p>
                </div>
                <div className="bg-[#303030] text-white p-4 rounded-lg">
                  <h5 className="font-bold mb-2 text-sm" style={{ fontFamily: "Britannic Bold, Impact, sans-serif" }}>Collaborate</h5>
                  <p className="text-xs" style={{ fontFamily: "Georgia, serif" }}>
                    Stakeholder Engagement: Engage all stakeholders; learners, facilitators, and leadership, to maintain alignment with CPI's mission of promoting scalable, flexible, and effective training solutions.
                  </p>
                </div>
                <div className="bg-[#303030] text-white p-4 rounded-lg">
                  <h5 className="font-bold mb-2 text-sm" style={{ fontFamily: "Britannic Bold, Impact, sans-serif" }}>Instruction</h5>
                  <p className="text-[10px]" style={{ fontFamily: "Georgia, serif" }}>
                    Customization: Set KPI targets and collection timelines before each build/cohort and re-check quarterly or right after any major context change. Session data: Capture engagement, social presence, facilitation, CSAT, and tech issues after every session (within 48 hours). Weekly ops pull: Refresh completion, platform analytics, and open QA/access issues every Friday EOD.
                  </p>
                </div>
              </div>

              <div className="relative aspect-video rounded-lg overflow-hidden">
                <Image
                  src="https://api.builder.io/api/v1/image/assets/TEMP/e176f02a2150ee35d0eb186976b357210634d11e?width=1472"
                  alt="Digital Analytics Visualization"
                  fill
                  className="object-cover"
                  sizes="100vw"
                />
              </div>
            </div>
          </div>

          {/* Slide 4: Outcomes & Tools */}
          <div className="relative">
            <div className="bg-white border-l-[19px] border-r-[19px] border-[rgba(153,0,0,0.5)] rounded-lg p-8 md:p-12">
              <div className="text-center mb-8">
                <h3 className="text-portfolio-primary font-poppins text-3xl md:text-4xl mb-4">
                  Strategic Selection Of Delivery Modes For Mental Health Workforce Training
                </h3>
                <p
                  className="text-xl md:text-2xl"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  Center For Practice For Innovation New York
                </p>
              </div>

              <div className="absolute left-12 top-0 w-[121px] h-[180px] bg-portfolio-primary flex items-center justify-center">
                <span
                  className="text-white text-6xl font-bold"
                  style={{ fontFamily: "Impact, sans-serif" }}
                >
                  02
                </span>
              </div>

              <div className="bg-gradient-to-b from-portfolio-primary to-[#7B0D29] text-white rounded-lg p-8 md:p-12 mb-6 relative overflow-hidden">
                {/* Decorative circles */}
                <div className="absolute right-0 top-0 w-[500px] h-[500px] rounded-full bg-[rgba(126,14,42,0.57)] -translate-y-1/3 translate-x-1/3"></div>
                
                <div className="relative z-10">
                  <h4
                    className="text-3xl md:text-4xl font-bold mb-6"
                    style={{ fontFamily: "Britannic Bold, Impact, sans-serif" }}
                  >
                    Outcomes.
                  </h4>
                  <div className="space-y-4 text-lg md:text-2xl mb-8" style={{ fontFamily: "Georgia, serif" }}>
                    <p>• A reusable, evidence‑aligned decision system CPI can apply across programs.</p>
                    <p>• Clear implementation roadmap</p>
                    <p className="pl-6">(Foundation & Planning → Design & Development → Implementation & Scaling → Sustainability & Innovation).</p>
                  </div>
                  <button className="border-2 border-white rounded-xl px-6 py-2 text-xl font-bold hover:bg-white hover:text-portfolio-primary transition-colors" style={{ fontFamily: "Britannic Bold, Impact, sans-serif" }}>
                    Read more
                  </button>
                </div>
              </div>

              <div className="bg-gradient-to-b from-portfolio-primary to-[#7B0D29] text-white rounded-lg p-8 md:p-12 mb-6">
                <h4
                  className="text-3xl md:text-4xl font-bold mb-6"
                  style={{ fontFamily: "Britannic Bold, Impact, sans-serif" }}
                >
                  Tools Used In The Project
                </h4>
                <div className="space-y-4 text-lg md:text-2xl" style={{ fontFamily: "Georgia, serif" }}>
                  <p>• A reusable, evidence‑aligned decision system CPI can apply across programs.</p>
                  <p>• Clear implementation roadmap</p>
                  <p className="pl-6">(Foundation & Planning → Design & Development → Implementation & Scaling → Sustainability & Innovation).</p>
                </div>
              </div>

              <div className="bg-gradient-to-b from-[#7B0D29] to-portfolio-primary text-white rounded-lg p-8 md:p-12 text-center">
                <p className="text-xl md:text-2xl" style={{ fontFamily: "Georgia, serif" }}>
                  The shift from "pick a tool" to explicit decision levels helped CPI link pedagogy to operations — and made scale + quality a both/and, not a trade‑off.
                </p>
              </div>
            </div>
          </div>
        </Slider>
      </div>
    </section>
  );
}
