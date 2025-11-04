import { Container, Typography, Button ,Box } from "@mui/material";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function OrderSuccess() {
  return (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            minHeight: "80vh", 
          }}
        >
    <Container
      sx={{
        textAlign: "center",
        mt: 10,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <Typography variant="h3" gutterBottom color="success.main">
          ✅ تم تأكيد الطلب بنجاح!
        </Typography>

        <Typography variant="h6" color="text.secondary" gutterBottom>
          شكرًا لشرائك من <strong>Techno-Store</strong> ❤️  
          سنقوم بشحن طلبك في أقرب وقت.
        </Typography>

        <motion.img
          src="https://cdn-icons-png.flaticon.com/512/7518/7518748.png"
          alt="Success"
          style={{ width: 150, marginTop: 30 }}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        />

        <Button
          variant="contained"
          component={Link}
          to="/"
          sx={{ mt: 5 }}
        >
          الرجوع إلى الصفحة الرئيسية
        </Button>
      </motion.div>
    </Container>
        </Box>
  );
}
