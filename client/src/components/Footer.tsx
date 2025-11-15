import { SiFacebook, SiInstagram, SiTiktok } from "react-icons/si";
import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-card border-t border-card-border mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold text-primary mb-4">DoBu Martial Arts</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Premier martial arts training facility offering expert instruction in
              Jiu-jitsu, Karate, Judo, and Muay Thai. Transform your body and mind
              through the discipline of martial arts.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2">
              <Link href="/martial-arts" data-testid="link-footer-martial-arts">
                <div className="text-sm text-muted-foreground hover:text-foreground cursor-pointer">
                  Martial Arts We Teach
                </div>
              </Link>
              <Link href="/membership" data-testid="link-footer-membership">
                <div className="text-sm text-muted-foreground hover:text-foreground cursor-pointer">
                  Membership & Prices
                </div>
              </Link>
              <Link href="/timetable" data-testid="link-footer-timetable">
                <div className="text-sm text-muted-foreground hover:text-foreground cursor-pointer">
                  Class Timetable
                </div>
              </Link>
              <Link href="/instructors" data-testid="link-footer-instructors">
                <div className="text-sm text-muted-foreground hover:text-foreground cursor-pointer">
                  Our Instructors
                </div>
              </Link>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-4">Contact & Social</h4>
            <div className="space-y-2 text-sm text-muted-foreground mb-4">
              <p>123 Warrior Street</p>
              <p>Fitness District, FC 12345</p>
              <p>info@dobu-martialarts.com</p>
              <p>+44 (0) 123 456 7890</p>
            </div>
            <div className="flex gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover-elevate rounded-full p-2"
                data-testid="link-facebook"
                aria-label="Visit our Facebook page"
              >
                <SiFacebook className="h-5 w-5 text-muted-foreground hover:text-foreground" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover-elevate rounded-full p-2"
                data-testid="link-instagram"
                aria-label="Visit our Instagram page"
              >
                <SiInstagram className="h-5 w-5 text-muted-foreground hover:text-foreground" />
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover-elevate rounded-full p-2"
                data-testid="link-tiktok"
                aria-label="Visit our TikTok page"
              >
                <SiTiktok className="h-5 w-5 text-muted-foreground hover:text-foreground" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} DoBu Martial Arts. All rights reserved.</p>
          <p className="mt-2 text-xs">Website created by WebSpace - Custom Web Development</p>
        </div>
      </div>
    </footer>
  );
}
