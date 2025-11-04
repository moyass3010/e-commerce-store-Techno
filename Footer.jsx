import { Box, Typography, IconButton, Link } from "@mui/material";
import { motion } from "framer-motion";
import { Facebook, Instagram, Twitter, Youtube, Linkedin } from "lucide-react";

export default function Footer() {
  const socialIcons = [
    { icon: <Facebook size={18} />, url: "https://facebook.com" },
    { icon: <Instagram size={18} />, url: "https://instagram.com" },
    { icon: <Twitter size={18} />, url: "https://twitter.com" },
    { icon: <Youtube size={18} />, url: "https://youtube.com" },
    { icon: <Linkedin size={18} />, url: "https://linkedin.com" },
  ];

  return (
    <motion.footer
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <Box
        sx={{
          py: 2,
          px: 2,
          mt: 0,
          textAlign: "center",
          backgroundColor: "#0d1117",
          color: "white",
          borderTop: "none",
          boxShadow: "0 -2px 10px rgba(0,0,0,0.3)",
        }}
      >
        <Typography
          variant="subtitle1"
          sx={{
            fontWeight: "bold",
            fontSize: "0.95rem",
            color: "#00bcd4",
          }}
        >
          🛒 Techno Store
        </Typography>

        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            gap: 1.5,
            my: 1,
          }}
        >
          {socialIcons.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              <IconButton
                component={Link}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  color: "#ccc",
                  backgroundColor: "rgba(255,255,255,0.05)",
                  p: 0.7,
                  "&:hover": {
                    backgroundColor: "rgba(255,255,255,0.2)",
                    color: "#00bcd4",
                  },
                }}
              >
                {item.icon}
              </IconButton>
            </motion.div>
          ))}
        </Box>

        <Typography
          variant="caption"
          sx={{
            opacity: 0.6,
            fontSize: "0.75rem",
            display: "block",
            mt: 0.5,
          }}
        >
          © {new Date().getFullYear()} جميع الحقوق محفوظة — Techno Store
        </Typography>
      </Box>
    </motion.footer>
  );
}
