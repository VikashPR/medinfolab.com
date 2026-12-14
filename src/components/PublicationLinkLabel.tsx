export function PublicationLinkLabel({ label }: { label: string }) {
  if (label !== "DOI") return label;

  return (
    <span style={{ whiteSpace: "nowrap" }}>
      <svg
        aria-hidden="true"
        focusable="false"
        width="1.1em"
        height="1.1em"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        style={{ verticalAlign: "-0.18em", marginRight: "0.3em" }}
      >
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
      </svg>
      {label}
    </span>
  );
}
