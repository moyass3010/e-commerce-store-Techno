"use client";
import { Grid, Card, CardMedia, CardContent, Typography, Button } from "@mui/material";
import { useCart } from "../context/CartContext";
import { products } from "../data/products";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.8, y: 30 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Products() {
  const { addToCart } = useCart();

  return (

    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      style={{ padding: "30px" }}
    >
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <Typography
          variant="h4"
          sx={{
            textAlign: "center",
            mb: 4,
            fontWeight: "bold",
            color: "#343333ff",
            textShadow: "0 0 10px rgba(255, 255, 255, 0.4)",
          }}
        >
           !منتجاتنا المميزة
        </Typography>
      </motion.div>

      <Grid container spacing={3}>
        {products.map((product) => (
          <Grid item xs={12} sm={6} md={4} key={product.id}>
            <motion.div
              variants={cardVariants}
              whileHover={{
                scale: 1.05,
                y: -5,
                boxShadow: "0px 10px 20px rgba(0,0,0,0.2)",
              }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
            >
              <Card
                sx={{
                  borderRadius: "20px",
                  overflow: "hidden",
                  background: "#1a1a1a",
                  color: "white",
                  transition: "all 0.3s ease",
                }}
              >
                <CardMedia
                  component="img"
                  height="200"
                  image={product.image}
                  alt={product.name}
                  sx={{
                    objectFit: "cover",
                    transition: "transform 0.4s ease",
                    "&:hover": { transform: "scale(1.08)" },
                  }}
                />
                <CardContent>
                  <Typography variant="h6" fontWeight="bold">
                    {product.name}
                  </Typography>
                  <Typography variant="body2" sx={{ opacity: 0.8 }}>
                    {product.description}
                  </Typography>
                  <Typography variant="subtitle1" sx={{ mt: 1, color: "#00bcd4" }}>
                    {product.price} ج.م
                  </Typography>
                  <Button
                    variant="contained"
                    color="info"
                    sx={{
                      mt: 2,
                      borderRadius: "20px",
                      px: 3,
                      py: 1,
                      fontWeight: "bold",
                      background: "linear-gradient(90deg, #00bcd4, #007acc)",
                      "&:hover": {
                        background: "linear-gradient(90deg, #0097a7, #005f8a)",
                      },
                    }}
                    onClick={() => addToCart(product)}
                  >
                    أضف إلى السلة
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>
    </motion.div>
  );
}
