import { Box, Typography, Button } from "@mui/material";
import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: "100vh", // ✅ خلى الصفحة بنفس ارتفاع الشاشة بالضبط
        backgroundImage:
          "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1400&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        color: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        flexDirection: "column",
        px: 2,
        overflow: "hidden",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <Typography
          variant="h3"
          sx={{
            fontWeight: "bold",
            mb: 1,
            background: "linear-gradient(90deg, #00bcd4, #007acc)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          مرحباً بك في تكنو ستور
        </Typography>

        <Typography
          variant="subtitle1"
          sx={{
            opacity: 0.9,
            maxWidth: "600px",
            mx: "auto",
            mb: 3,
            color: "#f0f0f0",
            fontWeight: "500",
          }}
        >
          اكتشف أحدث أجهزة اللاب توب والهواتف الذكية بأفضل الأسعار والعروض المميزة
        </Typography>
      </motion.div>

      {/* زرار تسوق الآن */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        <Button
          variant="contained"
          size="large"
          startIcon={<ShoppingBag />}
          onClick={() => navigate("/products")}
          sx={{
            borderRadius: "50px",
            px: 4,
            py: 1.2,
            fontWeight: "bold",
            fontSize: "1rem",
            background: "linear-gradient(90deg, #00bcd4, #007acc)",
            boxShadow: "0 4px 15px rgba(0, 188, 212, 0.3)",
            "&:hover": {
              background: "linear-gradient(90deg, #0097a7, #005f8a)",
              boxShadow: "0 4px 20px rgba(0, 188, 212, 0.5)",
            },
          }}
        >
          تسوق الآن
        </Button>
      </motion.div>
    </Box>
  );
}
