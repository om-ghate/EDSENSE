import React from "react";
import { Link } from "react-router-dom";
import styles from "./styles.module.css";

const Landing = () => {
  return (
    <div className={styles.page_wrapper}>
      {/* Navigation Bar */}
      <nav className={styles.navbar}>
        <div className={styles.nav_container}>
          <Link to="/" className={styles.brand}>
            <span className={styles.brand_badge}>ES</span>
            <span className={styles.brand_text}>ED-SENSE</span>
          </Link>
          <div className={styles.nav_links}>
            <a href="#about" className={styles.nav_link}>About</a>
            <a href="#methodology" className={styles.nav_link}>Methodology</a>
            <a href="#features" className={styles.nav_link}>Features</a>
            <a href="#research" className={styles.nav_link}>Research</a>
            <Link to="/login" className={styles.login_link}>Log In</Link>
            <Link to="/signup" className={styles.cta_btn_small}>Get Started</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className={styles.hero}>
        <div className={styles.hero_container}>
          <div className={styles.hero_content}>
            <span className={styles.pill_badge}>
              Early Screening &amp; Dynamic Intervention
            </span>
            <h1 className={styles.hero_title}>
              Empowering Students with{" "}
              <span className={styles.highlight}>Insufficient Number Sense</span>
            </h1>
            <p className={styles.hero_subtitle}>
              ED-SENSE is a research-backed, gamified educational platform designed for
              children aged 6–10 (Grades I–IV) to screen for dyscalculia and build
              foundational arithmetic skills using Bayesian Knowledge Tracing (BKT).
            </p>
            <div className={styles.hero_actions}>
              <Link to="/signup" className={styles.primary_btn}>
                Register Student
              </Link>
              <Link to="/login" className={styles.secondary_btn}>
                Sign In
              </Link>
            </div>
            <div className={styles.trust_row}>
              <div className={styles.trust_item}>
                <strong>158+</strong>
                <span>Students Screened</span>
              </div>
              <div className={styles.trust_divider}></div>
              <div className={styles.trust_item}>
                <strong>38 Levels</strong>
                <span>Across 3 Stages</span>
              </div>
              <div className={styles.trust_divider}></div>
              <div className={styles.trust_item}>
                <strong>BKT + DAG</strong>
                <span>Adaptive Engine</span>
              </div>
            </div>
          </div>

          <div className={styles.hero_visual}>
            <div className={styles.preview_card}>
              <div className={styles.preview_header}>
                <span className={styles.dot_gold}></span>
                <span className={styles.dot_blue}></span>
                <span className={styles.dot_gray}></span>
                <span className={styles.preview_title}>Stage Weightage &amp; Progress</span>
              </div>
              <div className={styles.chart_bars}>
                <div className={styles.bar_group}>
                  <div className={styles.bar} style={{ height: "88%" }}></div>
                  <span>Add (16)</span>
                  <small>40%</small>
                </div>
                <div className={styles.bar_group}>
                  <div className={styles.bar} style={{ height: "88%" }}></div>
                  <span>Sub (16)</span>
                  <small>40%</small>
                </div>
                <div className={styles.bar_group}>
                  <div className={styles.bar_gold} style={{ height: "48%" }}></div>
                  <span>Mul (6)</span>
                  <small>20%</small>
                </div>
              </div>
              <div className={styles.preview_footer}>
                <div>
                  <span className={styles.stat_label}>Total Score Scale</span>
                  <div className={styles.stat_value}>120 pts</div>
                </div>
                <span className={styles.pdf_tag}>PDF Report Ready</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* About Dyscalculia Section */}
      <section id="about" className={styles.about_section}>
        <div className={styles.section_container}>
          <div className={styles.section_header}>
            <span className={styles.section_tag}>Understanding the Challenge</span>
            <h2 className={styles.section_title}>What is Dyscalculia?</h2>
            <p className={styles.section_subtitle}>
              Dyscalculia is a neurodevelopmental learning disorder that affects a
              child&apos;s ability to understand numbers, grasp mathematical concepts, and
              perform basic calculations despite normal intelligence.
            </p>
          </div>
          <div className={styles.observation_grid}>
            <div className={styles.obs_card}>
              <h3>Symbol Confusion</h3>
              <p>Frequently misinterpreting basic mathematical signs such as + and × during calculations.</p>
            </div>
            <div className={styles.obs_card}>
              <h3>Finger Counting</h3>
              <p>Heavy reliance on manual counting up to 4th grade, reflecting weak internalized number sense.</p>
            </div>
            <div className={styles.obs_card}>
              <h3>Slow Response Time</h3>
              <p>Taking noticeably longer than peers to solve simple single- or two-digit arithmetic tasks.</p>
            </div>
            <div className={styles.obs_card}>
              <h3>Sustaining Focus</h3>
              <p>Frustration and reduced attention span when faced with rote, non-interactive math drills.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Methodology Section */}
      <section id="methodology" className={styles.methodology_section}>
        <div className={styles.section_container}>
          <div className={styles.section_header}>
            <span className={styles.section_tag}>How ED-SENSE Works</span>
            <h2 className={styles.section_title}>Adaptive Probabilistic Methodology</h2>
            <p className={styles.section_subtitle}>
              Grounded in educational data mining and serious gaming principles, every
              question dynamically adapts to the student&apos;s real-time knowledge state.
            </p>
          </div>

          <div className={styles.method_grid}>
            <div className={styles.method_card}>
              <div className={styles.icon_box}>01</div>
              <h3>Bayesian Knowledge Tracing (BKT)</h3>
              <p>
                Uses Directed Acyclic Graphs (DAGs) to model skill dependencies and
                continuously update mastery probability using prior mastery, learning,
                guessing, and slip rates.
              </p>
            </div>
            <div className={styles.method_card}>
              <div className={styles.icon_box}>02</div>
              <h3>Sum-and-Product Scoring</h3>
              <p>
                Evaluates both correctness and speed: <strong>Fast (1.2×)</strong>,{" "}
                <strong>Slow (0.9×)</strong>, Right (<strong>+1</strong>), Wrong (
                <strong>−0.7</strong>), and <strong>Special Wrong Answers (−1)</strong>{" "}
                that signal dyscalculia-linked patterns.
              </p>
            </div>
            <div className={styles.method_card}>
              <div className={styles.icon_box}>03</div>
              <h3>Dynamic Learning Paths</h3>
              <p>
                Scoring <strong>&ge; 3.3</strong> advances two levels;{" "}
                <strong>&ge; 2.5</strong> advances one level; lower scores after
                exhausting questions route students to a dedicated{" "}
                <strong>Support Level</strong> for guided practice.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Features Section */}
      <section id="features" className={styles.features}>
        <div className={styles.section_container}>
          <div className={styles.section_header}>
            <span className={styles.section_tag}>Platform Capabilities</span>
            <h2 className={styles.section_title}>Built for Young Learners &amp; Educators</h2>
            <p className={styles.section_subtitle}>
              Multisensory, low-stress tools that make screening accurate and learning engaging.
            </p>
          </div>
          <div className={styles.feature_grid}>
            <div className={styles.feature_card}>
              <div className={styles.icon_box}>A</div>
              <h3>Fruit Shop Manipulatives</h3>
              <p>
                Visual addition and subtraction with carry using interactive fruits:{" "}
                <strong>Apple (1)</strong>, <strong>Grapes (5)</strong>, and{" "}
                <strong>Watermelon (10)</strong>.
              </p>
            </div>
            <div className={styles.feature_card}>
              <div className={styles.icon_box}>B</div>
              <h3>Audio-Visual Support</h3>
              <p>
                Built-in Text-to-Speech verbalizes questions for auditory learners,
                reducing reading barriers during screening.
              </p>
            </div>
            <div className={styles.feature_card}>
              <div className={styles.icon_box}>C</div>
              <h3>Video Tutorial Hints</h3>
              <p>
                On-demand hint popups play guided video tutorials alongside a hint
                counter that encourages independent problem solving.
              </p>
            </div>
            <div className={styles.feature_card}>
              <div className={styles.icon_box}>D</div>
              <h3>Automated PDF Reports</h3>
              <p>
                Generates downloadable reports combining student details, percentage
                scores, risk status, and Area, Bar &amp; Pie charts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Research & Credits Section */}
      <section id="research" className={styles.research_section}>
        <div className={styles.section_container}>
          <div className={styles.research_box}>
            <div className={styles.research_text}>
              <span className={styles.gold_pill_dark}>Research Foundation</span>
              <h2>Conducted at DBIT &amp; Holy Cross High School, Mumbai</h2>
              <p>
                Field studies involved <strong>158 students</strong> (Grades 2–4) in the
                Smartick Dyscalculia pre-assessment phase, followed by{" "}
                <strong>60 students</strong> testing ED-SENSE and{" "}
                <strong>44 participants</strong> completing full evaluation criteria.
              </p>
              <p className={styles.citation_note}>
                Published at <strong>IEEE ICACTA 2023</strong>:{" "}
                <em>
                  &ldquo;Unlocking Math Potential: EDSense - A Personalized Intervention
                  Tool for Children with Dyscalculia&rdquo;
                </em>
              </p>
            </div>
            <div className={styles.research_team}>
              <h4>Project Team (DBIT, Kurla)</h4>
              <ul>
                <li><strong>Guide:</strong> Prof. Dipti Jadhav</li>
                <li>Om Ghate</li>
                <li>Raj Chaudhari</li>
                <li>Sarvesh Avhad</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footer_container}>
          <p>&copy; {new Date().getFullYear()} ED-SENSE &mdash; Don Bosco Institute of Technology, Mumbai.</p>
          <div className={styles.footer_links}>
            <Link to="/login">Login</Link>
            <Link to="/signup">Register</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
