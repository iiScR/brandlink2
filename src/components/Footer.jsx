function DribbbleIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.372 0 0 5.373 0 12s5.372 12 12 12 12-5.373 12-12S18.628 0 12 0zm9.885 11.441c-2.575-.422-4.943-.445-7.103-.073-.244-.563-.497-1.125-.767-1.68 2.31-1 4.165-2.358 5.548-4.082 1.35 1.594 2.197 3.619 2.322 5.835zm-3.842-7.282c-1.205 1.554-2.868 2.783-4.986 3.68-1.016-1.861-2.178-3.676-3.488-5.438.779-.197 1.591-.314 2.431-.314 2.275 0 4.368.779 6.043 2.072zM7.705 2.8c1.253 1.71 2.358 3.453 3.315 5.182-2.71 1.042-5.877 1.39-9.404 1.084C2.32 6.066 4.631 3.78 7.705 2.8zm-5.75 8.17c3.897.359 7.313-.143 10.35-1.496.289.574.57 1.153.836 1.736-.383.123-.764.268-1.133.435-2.518 1.17-4.594 2.925-6.152 5.278-2.088-1.745-3.484-4.293-3.901-7.253zm6.048 9.273c1.27-2.192 3.078-3.86 5.317-4.942.653-.303 1.331-.55 2.023-.743.45 2.401.585 4.91.397 7.512-2.29.57-4.693.457-6.937-.327zm9.586 1.488c.139-2.245-.013-4.39-.457-6.421 1.906-.237 3.985-.066 6.213.51-.473 2.258-1.713 4.229-3.39 5.661a9.89 9.89 0 01-2.366.25z" />
    </svg>
  )
}

function BehanceIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M22 7h-7V5h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14H15.97c.13 2.211 1.168 2.911 2.632 2.911 1.168 0 2.178-.59 2.5-1.549h2.624zm-7.649-3.67h5.185c-.083-1.574-.913-2.293-2.481-2.293-1.459 0-2.474.705-2.704 2.293zM9.216 8.317v7.683c0 1.188-.088 2.067-.088 2.067H6.3s.098-.881.098-1.734c0 0-1.055 2.008-3.698 2.008C.697 18.341 0 16.669 0 15.428c0-2.693 2.336-3.482 4.972-3.482h1.953v-.343c0-1.156-.42-1.79-1.795-1.79-.85 0-1.634.336-2.13.854H.75C1.167 8.676 3.165 7.5 5.613 7.5c2.736 0 3.603 1.401 3.603 3.817zM6.925 13.49H5.488c-1.554 0-2.63.477-2.63 1.68 0 .906.526 1.466 1.479 1.466 1.671 0 2.588-1.08 2.588-2.857v-.289z" />
    </svg>
  )
}

function LinkedInIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

function TwitterIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

const socials = [
  { icon: DribbbleIcon, label: 'Dribbble', href: '#' },
  { icon: BehanceIcon, label: 'Behance', href: '#' },
  { icon: LinkedInIcon, label: 'LinkedIn', href: '#' },
  { icon: TwitterIcon, label: 'Twitter', href: '#' },
]

export default function Footer() {
  return (
    <footer className="w-full py-16 border-t border-border">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-10 mb-12">
          <div>
            <h3 className="font-heading text-xl font-bold text-text mb-2">BrandLink</h3>
            <p className="font-body text-text-secondary text-sm">
              Cinematic websites for growing brands.
            </p>
          </div>

          {/* Newsletter */}
          <div className="flex flex-col sm:flex-row gap-3 max-w-[400px] w-full">
            <input
              type="email"
              placeholder="Enter your email"
              className="font-body flex-1 px-4 py-3 rounded-[12px] border border-border bg-white text-text text-sm transition-all"
            />
            <button className="px-6 py-3 bg-accent text-white font-heading text-sm font-bold uppercase tracking-[0.05em] rounded-[12px] hover:shadow-lg transition-shadow shrink-0">
              Subscribe
            </button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 pt-8 border-t border-border">
          <div className="flex items-center gap-6">
            <p className="font-body text-xs text-text-muted">
              &copy; {new Date().getFullYear()} BrandLink Agency. All rights reserved.
            </p>
          </div>
          <div className="flex items-center gap-4">
            {socials.map((social, i) => (
              <a
                key={i}
                href={social.href}
                aria-label={social.label}
                className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-text-secondary hover:text-text hover:bg-white hover:-translate-y-0.5 transition-all"
              >
                <social.icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
