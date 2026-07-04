import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  ChartNoAxesCombined,
  GraduationCap,
  MessageSquare,
  ShieldCheck,
  Users,
} from 'lucide-react';
import './Landing.css';

export default function Landing() {
  const bgVideo =
    'https://res.cloudinary.com/drdkujv3t/video/upload/v1783099685/Hailuo_Video_Animate_this_exact_image_witho_529495838842744832_cohmba.mp4';

  return (
    <div className="edu-page">
      <div className="edu-video-wrap" aria-hidden="true">
        <video className="edu-video" autoPlay muted loop playsInline preload="auto">
          <source src={bgVideo} type="video/mp4" />
        </video>
      </div>

      <div className="edu-overlay" />

      <nav className="edu-nav animate-fade-in">
        <div className="edu-logo">
          <GraduationCap size={28} />
          <span>JIREN HIGH SRS</span>
        </div>
        <div className="edu-nav-links">
          <a href="#programs">Programs</a>
          <a href="#benefits">Benefits</a>
          <a href="#stats">Impact</a>
          <Link to="/login" className="edu-login-link">
            Login
          </Link>
        </div>
      </nav>

      <main className="edu-main">
        <header className="edu-hero">
          <div className="edu-hero-copy animate-fade-in">
            <p className="edu-kicker">Excellence In Education</p>
            <h1>Jiren Secondary High School - Jimma</h1>
            <p className="edu-subtitle">
              Empowering the next generation of Ethiopian leaders with world-class education and modern digital school management.
            </p>
            <div className="edu-actions">
              <Link to="/register" className="edu-btn edu-btn-primary">
                Start Registration <ArrowRight size={16} />
              </Link>
              <Link to="/login" className="edu-btn edu-btn-ghost">
                Enter Portal
              </Link>
            </div>
            <div className="edu-mini-stats">
              <div>
                <strong>2000+</strong>
                <span>Students</span>
              </div>
              <div>
                <strong>80+</strong>
                <span>Expert Teachers</span>
              </div>
              <div>
                <strong>100%</strong>
                <span>Digital Ready</span>
              </div>
            </div>
          </div>

          <div className="edu-hero-card animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <div className="edu-hero-media">
              <video
                className="edu-hero-media-video"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
              >
                <source src={bgVideo} type="video/mp4" />
              </video>
            </div>
            <p className="edu-card-title">Why Families Trust Jiren</p>
            <ul>
              <li>
                <ShieldCheck size={18} />
                Secure student data with role-based access
              </li>
              <li>
                <ChartNoAxesCombined size={18} />
                Real-time attendance, marks, and progress insights
              </li>
              <li>
                <MessageSquare size={18} />
                Unified communication for students, teachers, and directors
              </li>
              <li>
                <BookOpen size={18} />
                Curriculum resources available anytime
              </li>
            </ul>
            <Link to="/login" className="edu-inline-link">
              Open Dashboard <ArrowRight size={14} />
            </Link>
          </div>
        </header>

        <section id="benefits" className="edu-benefits">
          <article>
            <Users size={22} />
            <h3>Unified School Workflow</h3>
            <p>Admissions, communication, grading, and reporting in one consistent system.</p>
          </article>
          <article>
            <BookOpen size={22} />
            <h3>Academic Clarity</h3>
            <p>Track performance trends and help learners improve with timely support.</p>
          </article>
          <article>
            <ShieldCheck size={22} />
            <h3>Reliable by Design</h3>
            <p>Built with secure validation, authentication, and data protection standards.</p>
          </article>
        </section>

        <section id="stats" className="edu-impact">
          <div>
            <h2>30+</h2>
            <p>Professional Instructors</p>
          </div>
          <div>
            <h2>6K+</h2>
            <p>Students Served</p>
          </div>
          <div>
            <h2>Grades 9-12</h2>
            <p>Academic Range</p>
          </div>
          <div>
            <h2>100%</h2>
            <p>Digital Readiness</p>
          </div>
        </section>

        <section id="programs" className="edu-programs">
          <h2>About Jiren Secondary</h2>
          <p>Located in the heart of Jimma, Jiren Secondary High School combines strong academic values with modern digital management.</p>
          <div className="edu-program-grid">
            <div>
              <h4>Student Portal</h4>
              <p>View timetable, marks, announcements, and learning resources from one place.</p>
            </div>
            <div>
              <h4>Teacher Workspace</h4>
              <p>Manage attendance, marks, class data, and digital content delivery.</p>
            </div>
            <div>
              <h4>Director Dashboard</h4>
              <p>Oversee users, subjects, announcements, and complete school reporting.</p>
            </div>
          </div>
        </section>

        <footer className="edu-footer">
          <p>Jiren Secondary High School Management System</p>
          <span>Production-ready design template adaptable for other schools.</span>
        </footer>
      </main>
    </div>
  );
}
