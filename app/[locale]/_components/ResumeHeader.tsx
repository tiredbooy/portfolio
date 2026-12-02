import Image from "next/image";
import Profile from "@/public/profile.jpg";
import { MdEmail, MdPhone } from "react-icons/md";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { IoGlobeOutline } from "react-icons/io5";
import { profile } from "@/data/profile";
import { resumeLocale } from "./resumeLocale";

async function ResumeHeader() {
  const { t } = await resumeLocale();

  return (
    <div className="w-full px-6 sm:px-8 py-12 border-b border-divider">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-12">
          {/* Profile Image */}
          <div className="relative w-40 h-40 md:w-48 md:h-48 flex-shrink-0">
            <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary rounded-full blur-2xl opacity-30"></div>
            <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-border shadow-purple-glow">
              <Image
                src={Profile}
                fill
                className="object-cover"
                alt={t(profile.name)}
                priority
              />
            </div>
          </div>

          {/* Header Info */}
          <div className="flex-1 w-full text-center md:text-start">
            <div className="mb-8">
              <h1 className="mb-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
                {t(profile.name)}
              </h1>
              <h2 className="text-lg font-semibold text-primary sm:text-xl md:text-2xl">
                {t(profile.role)}
              </h2>
            </div>

            <div className="mb-8 flex flex-col items-center gap-3 md:items-start">
              <a
                href="mailto:mahdykazemyo1i2@gmail.com"
                className="flex items-center gap-3 text-muted hover:text-primary transition-colors group"
              >
                <span className="text-sm sm:text-base">
                  mahdykazemyo1i2@gmail.com
                </span>
                <MdEmail className="w-5 h-5 sm:w-6 sm:h-6 text-primary group-hover:scale-110 transition-transform" />
              </a>

              <a
                href="tel:+989001583000"
                className="flex items-center gap-3 text-muted hover:text-primary transition-colors group"
              >
                <span className="text-sm sm:text-base" dir="ltr">
                  0900 158 3000
                </span>
                <MdPhone className="w-5 h-5 sm:w-6 sm:h-6 text-primary group-hover:scale-110 transition-transform" />
              </a>
            </div>

            {/* Social Links */}
            <div className="flex justify-center gap-3 md:justify-start">
              <a
                href="https://www.linkedin.com/in/tiredboy/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-surface border border-border flex items-center justify-center hover:border-primary hover:bg-surface-elevated transition-all hover:shadow-glow group"
                aria-label="LinkedIn Profile"
              >
                <FaLinkedin className="w-5 h-5 text-subtle group-hover:text-primary transition-colors" />
              </a>

              <a
                href="https://github.com/tiredbooy"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-surface border border-border flex items-center justify-center hover:border-primary hover:bg-surface-elevated transition-all hover:shadow-glow group"
                aria-label="GitHub Profile"
              >
                <FaGithub className="w-5 h-5 text-subtle group-hover:text-primary transition-colors" />
              </a>

              <a
                href="https://tiredbooy.ir"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-surface border border-border flex items-center justify-center hover:border-primary hover:bg-surface-elevated transition-all hover:shadow-glow group"
                aria-label="Personal Website"
              >
                <IoGlobeOutline className="w-5 h-5 text-subtle group-hover:text-primary transition-colors" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ResumeHeader;
