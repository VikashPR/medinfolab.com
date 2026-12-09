"use client";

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
    borderRadius: "6px",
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

export function ContactSection() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <Box component="section" className="join obs" id="join">
      <Container
        maxWidth={false}
        sx={{
          maxWidth: "1240px",
          px: { xs: "20px", sm: "32px", md: "48px" },
        }}
      >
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
          </Box>

          <Box
            component="form"
            id="contact"
            onSubmit={handleSubmit}
            sx={{
              scrollMarginTop: "var(--header-offset, 96px)",
            }}
          >
            <Stack spacing={2.25}>
              {submitted && (
                <Alert
                  severity="success"
                  onClose={() => setSubmitted(false)}
                  sx={{
                    borderRadius: "6px",
                    backgroundColor: "#FFFFFF",
                    color: "#14222F",
                  }}
                >
                  Enquiry submitted.
                </Alert>
              )}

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

              <Box>
                <Button
                  type="submit"
                  variant="contained"
                  disableElevation
                  sx={{
                    backgroundColor: "#FFFFFF",
                    color: "#BD1E3C",
                    borderRadius: "6px",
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
                  Submit enquiry
                </Button>
              </Box>
            </Stack>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
