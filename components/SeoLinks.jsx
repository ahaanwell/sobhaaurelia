export const SITE_URL = "https://www.sobhaaurelia.com";

export function IntLink({ href, children }) {
  return (
    <a className="font-bold text-[#3764e3]" href={`${SITE_URL}${href}`}>
      {children}
    </a>
  );
}

export function ExtLink({ href, children }) {
  return (
    <a
      className="font-bold text-[#3764e3]"
      href={href}
      target="_blank"
      rel="nofollow noopener noreferrer"
    >
      {children}
    </a>
  );
}
