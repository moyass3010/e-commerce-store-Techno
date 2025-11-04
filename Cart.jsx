import {
  Container,
  Typography,
  Button,
  List,
  ListItem,
  ListItemText,
  Box,
} from "@mui/material";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

export default function Cart() {
  const { cart, removeFromCart, clearCart } = useCart();
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        minHeight: "80vh", 
      }}
    >
      <Container sx={{ mt: 5, flex: 1 }}>
        <Typography variant="h5" gutterBottom>
          سلة المشتريات 🛒
        </Typography>

        {cart.length === 0 ? (
          <Typography>السلة فارغة حالياً</Typography>
        ) : (
          <>
            <List>
              {cart.map((item) => (
                <ListItem key={item.id} divider>
                  <ListItemText
                    primary={item.name}
                    secondary={`السعر: $${item.price}`}
                  />
                  <Button color="error" onClick={() => removeFromCart(item.id)}>
                    حذف
                  </Button>
                </ListItem>
              ))}
            </List>

            <Typography variant="h6" sx={{ mt: 2 }}>
              الإجمالي: {totalPrice.toFixed(2)} ج.م 💵
            </Typography>

            <Box sx={{ mt: 2 }}>
              <Button variant="contained" color="secondary" onClick={clearCart}>
                تفريغ السلة
              </Button>

              <Button
                variant="contained"
                color="primary"
                sx={{ ml: 2 }}
                component={Link}
                to="/checkout"
              >
                إتمام الشراء 🧾
              </Button>
            </Box>
          </>
        )}
      </Container>
    </Box>
  );
}
