"use client";

import React from "react";
import { Card, CardContent, CardMedia, Typography, Button, Box } from "@mui/material";
import { motion } from "framer-motion";
import { ShoppingCart } from "lucide-react";
import { toast } from "react-toastify";

export default function ProductCard({ product, onAddToCart }) {
  const handleAdd = () => {
    if (onAddToCart) onAddToCart(product);
    toast.success(`${product.name} تمت إضافته إلى السلة 🛒`);
  };

  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2 }}
    >
      <Card
        sx={{
          borderRadius: "16px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
          overflow: "hidden",
          backgroundColor: "#fff",
          "&:hover": { boxShadow: "0 6px 25px rgba(0,0,0,0.15)" },
        }}
      >
        <CardMedia
          component="img"
          height="220"
          image={product.image}
          alt={product.name}
          sx={{ objectFit: "cover" }}
        />
        <CardContent>
          <Typography
            variant="h6"
            component="div"
            sx={{
              fontWeight: 600,
              mb: 1,
              color: "#0a1d37",
              textAlign: "center",
            }}
          >
            {product.name}
          </Typography>

          <Typography
            variant="body1"
            sx={{
              fontWeight: "bold",
              color: "#00bfff",
              textAlign: "center",
              mb: 2,
            }}
          >
            {product.price} ج.م
          </Typography>

          <Box textAlign="center">
            <Button
              variant="contained"
              startIcon={<ShoppingCart size={18} />}
              onClick={handleAdd}
              sx={{
                backgroundColor: "#0a1d37",
                "&:hover": { backgroundColor: "#122b57" },
                borderRadius: "8px",
                px: 3,
              }}
            >
              أضف إلى السلة
            </Button>
          </Box>
        </CardContent>
      </Card>
    </motion.div>
  );
}
