import { Link } from "react-router-dom";
import logo from "../assets/tiviti-logo.png";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-inkdeep mt-20">
      <div className="h-[3px] bg-brand-gradient" />
      <div className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-4 gap-8">
        <div>
          <img src={logo} alt="TIVITI" className="h-14 w-auto mb-3" />
          <p className="text-mute text-sm">Where Creativity Meets Opportunity.</p>
        </div>

        <div>
          <h4 className="font-display text-sm tracking-wide text-paper mb-3">EXPLORE</h4>
          <ul className="space-y-2 text-sm text-mute">
            <li><Link to="/" className="hover:text-tangerine transition-colors">Home</Link></li>
            <li><Link to="/opportunities" className="hover:text-tangerine transition-colors">Opportunity Board</Link></li>
            <li><Link to="/talent" className="hover:text-tangerine transition-colors">Find Talent</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm tracking-wide text-paper mb-3">COMPANY</h4>
          <ul className="space-y-2 text-sm text-mute">
            <li><Link to="/about" className="hover:text-tangerine transition-colors">About</Link></li>
            <li><Link to="/contact" className="hover:text-tangerine transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm tracking-wide text-paper mb-3">GET STARTED</h4>
          <ul className="space-y-2 text-sm text-mute">
            <li><Link to="/register?role=creative" className="hover:text-magenta transition-colors">Join as a Creative</Link></li>
            <li><Link to="/register?role=client" className="hover:text-sky transition-colors">Hire Talent</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <p className="max-w-6xl mx-auto px-6 py-5 text-xs text-mute font-mono">
          © {new Date().getFullYear()} TIVITI. Where Creativity Meets Opportunity.
        </p>
      </div>
    </footer>
  );
}
