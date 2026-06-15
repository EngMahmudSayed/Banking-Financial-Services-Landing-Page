import logo from "../assets/logo.svg";
import facebook from "../assets/facebook.svg";
import instagram from "../assets/instagram.svg";
import linkedin from "../assets/linkedin.svg";
import twitter from "../assets/twitter.svg";
const Footer = () => {
  const footerLinks = [
    {
      title: "Useful Links",
      links: [
        "Content",
        "How it Works",
        "Create",
        "Explore",
        "Terms & Services",
      ],
    },
    {
      title: "Community",
      links: ["Help Center", "Partners", "Suggestions", "Blog", "Newsletters"],
    },
    {
      title: "Partner",
      links: ["Our Partner", "Become a Partner"],
    },
  ];

  const socialIcons = [
    {
      name: "Twitter/X",
      icon: twitter,
    },
    {
      name: "LinkedIn",
      icon: linkedin,
    },
    {
      name: "Instagram",
      icon: instagram,
    },
    {
      name: "Facebook",
      icon: facebook,
    },
  ];

  return (
    <footer className="relative w-full pt-16 pb-8 px-6 sm:px-16 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col justify-between lg:flex-row  gap-12 mb-12 animate-slide-in-up">
          {/* Brand */}
          <div className="flex-1 flex flex-col justify-start mr-10">
            <img src={logo} className="`w-66.5 h-[72.14px] object-contain" />
            <p className="text-gray-400 text-sm leading-relaxed mt-8 max-w-78 ">
              A new way to make the payments easy, reliable and secure.
            </p>
          </div>

          {/* Links */}
          <div className="flex-[1.5] w-full flex flex-row justify-between flex-wrap md:mt-0 mt-10">
            {footerLinks.map((col, idx) => (
              <div
                key={col.title}
                style={{ animationDelay: `${0.2 + idx * 0.1}s` }}
                className="animate-slide-in-up"
              >
                <h4 className="text-white font-semibold text-sm mb-4 ">
                  {col.title}
                </h4>
                <ul className="flex flex-col gap-2 ">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-gray-400 text-sm hover:text-cyan-400 transition-colors link-hover"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-8">
          <p className="text-gray-500 text-sm">
            Copyright © 2024 HooBank. All Rights Reserved.
          </p>
          <div className="flex items-center gap-4">
            {socialIcons.map((s, idx) => (
              <a
                key={s.name}
                href="#"
                aria-label={s.name}
                className="text-gray-400 hover:text-cyan-400 transition-colors hover-scale"
                style={{ animationDelay: `${0.5 + idx * 0.1}s` }}
              >
                <img src={s.icon} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
