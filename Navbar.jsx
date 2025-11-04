import { Link } from "react-router-dom";
import { ShoppingCart } from "@mui/icons-material";
import { AppBar, Toolbar, Typography, IconButton, Badge } from "@mui/material";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { cart } = useCart();

  return (
    <AppBar position="sticky" color="primary">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          <Link to="/" style={{ color: "white", textDecoration: "none" }}>
            Techno-Store  💻
          </Link>
        </Typography>
        <Link to="/products" style={{ color: "white", textDecoration: "none", marginRight: 20 }}>
          المنتجات
        </Link>
        <IconButton component={Link} to="/cart" color="inherit">
          <Badge badgeContent={cart.length} color="error">
            <ShoppingCart />
          </Badge>
        </IconButton>
      </Toolbar>
    </AppBar>
  );
}
