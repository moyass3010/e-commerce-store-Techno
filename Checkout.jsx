import { useState } from "react";
import { Container, TextField, Typography, Button, Box } from "@mui/material";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { toast } from "react-toastify";

export default function Checkout() {
  const navigate = useNavigate();
  const { cart, clearCart } = useCart();

  const [form, setForm] = useState({
    name: "",
    address: "",
    phone: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.address || !form.phone) {
      toast.error("من فضلك املأ كل الحقول المطلوبة ❌");
      return;
    }

    if (cart.length === 0) {
      toast.info("السلة فارغة! أضف منتجات أولًا 🛒");
      return;
    }

    clearCart();
    toast.success("تم إرسال الطلب بنجاح ✅");

    navigate("/order-success");
  };

  return (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            minHeight: "80vh", 
          }}
        >
    <Container sx={{ mt: 6, maxWidth: "600px" }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {cart.length > 0 && (
  <Typography variant="h6" color="primary" textAlign="center">
    الإجمالي الكلي: {cart.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2)} ج.م 💰
  </Typography>
)}

        <Typography variant="h4" gutterBottom textAlign="center">
          🧾 إتمام الشراء
        </Typography>

        <Typography
          variant="body1"
          color="text.secondary"
          textAlign="center"
          mb={3}
        >
          برجاء إدخال بياناتك لتأكيد الطلب.
        </Typography>

        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 2,
            backgroundColor: "#fafafa",
            p: 3,
            borderRadius: 3,
            boxShadow: 2,
          }}
        >
          <TextField
            label="الاسم الكامل"
            name="name"
            value={form.name}
            onChange={handleChange}
            fullWidth
            required
          />

          <TextField
            label="العنوان"
            name="address"
            value={form.address}
            onChange={handleChange}
            fullWidth
            required
          />

          <TextField
            label="رقم الهاتف"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            fullWidth
            required
          />

          <Button
            type="submit"
            variant="contained"
            color="primary"
            sx={{ mt: 2 }}
          >
            تأكيد الطلب ✅
          </Button>
        </Box>
      </motion.div>
    </Container>
        </Box>
  );
}
