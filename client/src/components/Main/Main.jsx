import React from "react";
import { useNavigate } from "react-router-dom";
import styles from "./styles.module.css";

const Main = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("payload");
    window.location = "/login";
  };

  const handleStartQuiz = () => {
    navigate("/test");
  };

  return (
    <div className={styles.page_wrapper}>
      {/* Top Navbar */}
      <nav className={styles.navbar}>
        <div className={styles.nav_container}>
          <div className={styles.brand}>
            <span className={styles.brand_badge}>ES</span>
            <span className={styles.brand_text}>ED-SENSE</span>
          </div>
          <div className={styles.nav_actions}>
            <span className={styles.status_pill}>Session Active</span>
            <button className={styles.logout_btn} onClick={handleLogout}>
              Log Out
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className={styles.main_content}>
        <div className={styles.hero_card}>
          <div className={styles.card_top}>
            <span className={styles.pill_badge}>Adaptive Math Assessment</span>
            <h1 className={styles.title}>
              Welcome to the <span className={styles.highlight}>ED-SENSE</span> Quiz
            </h1>
            <p className={styles.subtitle}>
              This interactive assessment evaluates your number sense across three
              progressive stages—Addition, Subtraction, and Multiplication—and
              adapts to your pace in real time.
            </p>
          </div>

          {/* Stage Overview Cards */}
          <div className={styles.stage_grid}>
            <div className={styles.stage_card}>
              <div className={styles.stage_header}>
                <span className={styles.stage_num}>Stage 1</span>
                <span className={styles.weight_badge}>40%</span>
              </div>
              <h3>Addition</h3>
              <p>16 adaptive levels from 1-digit sums to 3-digit carry-over.</p>
            </div>

            <div className={styles.stage_card}>
              <div className={styles.stage_header}>
                <span className={styles.stage_num}>Stage 2</span>
                <span className={styles.weight_badge}>40%</span>
              </div>
              <h3>Subtraction</h3>
              <p>16 adaptive levels covering borrowing and multi-digit problems.</p>
            </div>

            <div className={styles.stage_card}>
              <div className={styles.stage_header}>
                <span className={styles.stage_num}>Stage 3</span>
                <span className={styles.weight_badge_gold}>20%</span>
              </div>
              <h3>Multiplication</h3>
              <p>6 progressive levels from single-digit facts to 2-digit products.</p>
            </div>
          </div>

          {/* Helpful Tips */}
          <div className={styles.instructions_box}>
            <h4>Before you begin:</h4>
            <ul>
              <li>Find a quiet space and use headphones if you want audio question support.</li>
              <li>Take your time, but try to answer accurately—both speed and accuracy are measured.</li>
              <li>Click the <strong>Hint ?</strong> button anytime during the quiz for a guided video tutorial.</li>
            </ul>
          </div>

          {/* CTA */}
          <div className={styles.cta_area}>
            <button className={styles.start_btn} onClick={handleStartQuiz}>
              Start Quiz &rarr;
            </button>
            <span className={styles.cta_note}>
              You will receive an instant visual &amp; downloadable PDF report upon completion.
            </span>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Main;
