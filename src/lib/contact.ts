export const labInbox = "medinfolab@bme.iith.ac.in";
export const enquirySubject = "MInDH Lab enquiry";
export const limits = { fullName: 120, email: 254, organization: 180, message: 4000 };

export function parseEnquiry(value: unknown) {
  if (!value || typeof value !== "object") return null;
  const fields = value as Record<string, unknown>;
  const { fullName, email, organization = "", message } = fields;
  if (
    typeof fullName !== "string" || !fullName.trim() || fullName.length > limits.fullName ||
    typeof email !== "string" || email.length > limits.email ||
    !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email.trim()) ||
    typeof organization !== "string" || organization.length > limits.organization ||
    typeof message !== "string" || !message.trim() || message.length > limits.message ||
    /[\r\n\0]/.test(fullName + email + organization) || message.includes("\0")
  ) return null;

  return {
    email: email.trim(),
    text: [
      `Name: ${fullName.trim()}`,
      `Email: ${email.trim()}`,
      ...(organization.trim() ? [`Institution: ${organization.trim()}`] : []),
      "",
      message.trim(),
    ].join("\n"),
  };
}
