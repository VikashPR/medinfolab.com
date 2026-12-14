"use client";

import { enquirySubject, labInbox, limits, parseEnquiry } from "@/lib/contact";
import { useState, type CSSProperties, type FormEvent } from "react";
import {
  Alert,
  Box,
  Button,
  Container,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

const fieldSx = {
  "& .MuiOutlinedInput-root": {
    backgroundColor: "#FFFFFF",
    borderRadius: "var(--radius-control)",
    color: "#14222F",
    "& fieldset": {
      borderColor: "transparent",
    },
    "&:hover fieldset": {
      borderColor: "rgba(255, 255, 255, 0.7)",
    },
    "&.Mui-focused": {
      boxShadow: "0 0 0 3px rgba(255, 255, 255, 0.35)",
    },
    "&.Mui-focused fieldset": {
      borderColor: "#FFFFFF",
      borderWidth: "1px",
    },
  },
  "& .MuiInputBase-input": {
    py: 1.25,
    px: 1.5,
    fontSize: "0.95rem",
  },
};

const labelSx = {
  display: "block",
  color: "#FFFFFF",
  fontSize: "0.875rem",
  fontWeight: 600,
  mb: 0.75,
};

export function ContactSection({ canSend }: { canSend: boolean }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [notice, setNotice] = useState<{ severity: "error" | "info" | "success"; text: string } | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;
    const data = { fullName, email, organization, message, website: new FormData(event.currentTarget).get("website") };
    const enquiry = parseEnquiry(data);
    if (!enquiry) {
      setNotice({ severity: "error", text: "Check your name, email address and message." });
      return;
    }
    if (!canSend) {
      const draft = new URL(`mailto:${labInbox}`);
      draft.search = `subject=${encodeURIComponent(enquirySubject)}&body=${encodeURIComponent(enquiry.text)}`;
      setNotice({ severity: "info", text: `Send the draft in your email app. If it didn't open, email ${labInbox} directly.` });
      window.location.href = draft.href;
      return;
    }

    setSending(true);
    setNotice(null);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(15_000),
      });
      if (!response.ok || !(await response.json()).success) {
        const text = response.status === 429
          ? "Please wait 30 seconds before sending another enquiry."
          : `We could not confirm submission. Try again or email ${labInbox}.`;
        setNotice({ severity: "error", text });
        return;
      }
      setFullName("");
      setEmail("");
      setOrganization("");
      setMessage("");
      setNotice({ severity: "success", text: "Thank you. Your enquiry was accepted for delivery." });
    } catch {
      setNotice({ severity: "error", text: `We could not confirm submission. Try again or email ${labInbox}.` });
    } finally {
      setSending(false);
    }
  };

  return (
    <Box component="section" className="join obs" id="join">
      <Container maxWidth={false} disableGutters className="site-container">
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "5fr 7fr" },
            gap: { xs: 5, md: 7 },
            alignItems: "start",
          }}
        >
          <Box>
            <Typography component="h2" className="rv">
              Join the lab.
            </Typography>
            <Typography
              component="p"
              className="rv"
              style={{ "--rd": ".08s" } as CSSProperties}
            >
              We welcome PhD students, postdocs and project staff interested in
              AI for health. Tell us what you want to build.
            </Typography>
            <Box component="a" href={`mailto:${labInbox}`} sx={{ display: "inline-block", mt: 2, "&&": { textDecoration: "underline" } }}>
              {labInbox}
            </Box>
          </Box>

          <Box component="form" id="contact" onSubmit={handleSubmit} onChange={() => setNotice(null)} aria-busy={sending}>
            <Stack spacing={2.25}>
              <input type="text" name="website" hidden tabIndex={-1} autoComplete="off" />
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                  gap: 2,
                }}
              >
                <Box>
                  <Typography component="label" htmlFor="contact-full-name" sx={labelSx}>
                    Full name *
                  </Typography>
                  <TextField
                    id="contact-full-name"
                    required
                    fullWidth
                    disabled={sending}
                    slotProps={{ htmlInput: { maxLength: limits.fullName } }}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    sx={fieldSx}
                  />
                </Box>
                <Box>
                  <Typography component="label" htmlFor="contact-email" sx={labelSx}>
                    Email address *
                  </Typography>
                  <TextField
                    id="contact-email"
                    required
                    fullWidth
                    type="email"
                    disabled={sending}
                    slotProps={{ htmlInput: { maxLength: limits.email } }}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    sx={fieldSx}
                  />
                </Box>
              </Box>

              <Box>
                <Typography component="label" htmlFor="contact-organization" sx={labelSx}>
                  Institution / Organization
                </Typography>
                <TextField
                  id="contact-organization"
                  fullWidth
                  disabled={sending}
                  slotProps={{ htmlInput: { maxLength: limits.organization } }}
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  sx={fieldSx}
                />
              </Box>

              <Box>
                <Typography component="label" htmlFor="contact-message" sx={labelSx}>
                  Message *
                </Typography>
                <TextField
                  id="contact-message"
                  required
                  fullWidth
                  multiline
                  rows={4}
                  disabled={sending}
                  slotProps={{ htmlInput: { maxLength: limits.message } }}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  sx={{
                    ...fieldSx,
                    "& .MuiOutlinedInput-root": {
                      ...fieldSx["& .MuiOutlinedInput-root"],
                      p: 0,
                    },
                    "& .MuiInputBase-input": {
                      p: 1.5,
                      fontSize: "0.95rem",
                    },
                  }}
                />
              </Box>

              <Typography
                variant="body2"
                sx={{
                  color: "rgba(255, 255, 255, 0.88)",
                  fontSize: "0.84rem",
                }}
              >
                Please do not include patient information or sensitive personal data.
              </Typography>

              {notice && (
                <Alert severity={notice.severity} onClose={() => setNotice(null)}
                  sx={{ borderRadius: "var(--radius-control)", bgcolor: "background.paper", color: "text.primary" }}>
                  {notice.text}
                </Alert>
              )}
              <Box>
                <Button
                  type="submit"
                  disabled={sending}
                  variant="contained"
                  disableElevation
                  sx={{
                    backgroundColor: "#FFFFFF",
                    color: "#BD1E3C",
                    borderRadius: "var(--radius-control)",
                    px: 3,
                    py: 1.15,
                    fontSize: "0.95rem",
                    fontWeight: 600,
                    textTransform: "none",
                    "&:hover": {
                      backgroundColor: "#F5F5F5",
                    },
                    "&:focus-visible": {
                      outline: "3px solid #FFFFFF",
                      outlineOffset: "3px",
                    },
                  }}
                >
                  {sending ? "Sending…" : canSend ? "Submit enquiry" : "Open email draft"}
                </Button>
              </Box>
            </Stack>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
