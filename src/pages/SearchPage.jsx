import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addSaved, removeSaved } from "../features/saved/savedSlice";
import FoodCard from "../components/FoodCard";

import {
  Box,
  Button,
  Container,
  TextField,
  Typography,
  Paper,
} from "@mui/material";

const groceryProducts = [
  {
    code: "1",
    product_name: "Fresh Milk",
    category: "dairy",
    tags: "milk dairy drink healthy protein calcium",
    brands: "Daily Dairy",
    nutriscore_grade: "b",
    image_url: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400",
  },
  {
    code: "2",
    product_name: "Organic Milk",
    category: "dairy",
    tags: "milk dairy organic drink healthy protein",
    brands: "Farm Fresh",
    nutriscore_grade: "a",
    image_url: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400",
  },
  {
    code: "3",
    product_name: "White Bread",
    category: "bakery",
    tags: "bread bakery breakfast toast sandwich",
    brands: "Bakery Fresh",
    nutriscore_grade: "c",
    image_url: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400",
  },
  {
    code: "4",
    product_name: "Brown Bread",
    category: "bakery",
    tags: "bread bakery healthy breakfast toast sandwich",
    brands: "Healthy Bakery",
    nutriscore_grade: "b",
    image_url: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=400",
  },
  {
    code: "5",
    product_name: "Potato Chips",
    category: "snack",
    tags: "chips snack crispy potato salty",
    brands: "Snack Time",
    nutriscore_grade: "d",
    image_url: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400",
  },
  {
    code: "6",
    product_name: "Chocolate Chips",
    category: "snack",
    tags: "chips chocolate snack sweet dessert",
    brands: "Sweet Bite",
    nutriscore_grade: "d",
    image_url: "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=400",
  },
  {
    code: "7",
    product_name: "Red Apple",
    category: "fruit",
    tags: "apple fruit fresh healthy red",
    brands: "Fresh Fruits",
    nutriscore_grade: "a",
    image_url: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400",
  },
  {
    code: "8",
    product_name: "Green Apple",
    category: "fruit",
    tags: "apple fruit fresh healthy green",
    brands: "Fruit Basket",
    nutriscore_grade: "a",
    image_url: "https://images.unsplash.com/photo-1570913149827-d2ac84ab3f9a?w=400",
  },
  {
    code: "9",
    product_name: "Apple Juice",
    category: "drink",
    tags: "apple juice drink fruit sweet beverage",
    brands: "Fresh Drink",
    nutriscore_grade: "c",
    image_url: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400",
  },
  {
    code: "10",
    product_name: "Fresh Vegetables",
    category: "vegetable",
    tags: "vegetable vegetables fresh healthy farm organic green",
    brands: "Farm Fresh",
    nutriscore_grade: "a",
    image_url: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400",
  },
  {
    code: "11",
    product_name: "Mixed Vegetables",
    category: "vegetable",
    tags: "vegetable vegetables mixed fresh healthy farm",
    brands: "Green Basket",
    nutriscore_grade: "a",
    image_url: "https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c?w=400",
  },
  {
    code: "12",
    product_name: "Rice",
    category: "grains",
    tags: "rice grains food lunch dinner cooking",
    brands: "Daily Grains",
    nutriscore_grade: "b",
    image_url: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400",
  },
  {
    code: "13",
    product_name: "Basmati Rice",
    category: "grains",
    tags: "rice basmati grains food lunch dinner cooking",
    brands: "Royal Grains",
    nutriscore_grade: "b",
    image_url: "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?w=400",
  },
  {
    code: "14",
    product_name: "Eggs",
    category: "dairy",
    tags: "eggs protein breakfast healthy farm",
    brands: "Protein Fresh",
    nutriscore_grade: "a",
    image_url: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=400",
  },
  {
    code: "15",
    product_name: "Organic Eggs",
    category: "dairy",
    tags: "eggs organic protein breakfast healthy farm",
    brands: "Healthy Farm",
    nutriscore_grade: "a",
    image_url: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400",
  },
  {
    code: "16",
    product_name: "Dark Chocolate",
    category: "chocolate",
    tags: "chocolate sweet dessert snack candy",
    brands: "Sweet Bite",
    nutriscore_grade: "d",
    image_url: "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=400",
  },
];

function SearchPage() {
  const [query, setQuery] = useState("");
  const [foods, setFoods] = useState([]);

  const savedItems = useSelector((state) => state.saved);
  const dispatch = useDispatch();

  const handleSearch = () => {
    const searchText = query.trim().toLowerCase();

    if (!searchText) return;

    const results = groceryProducts.filter(
      (item) =>
        item.product_name.toLowerCase().includes(searchText) ||
        item.category.toLowerCase().includes(searchText) ||
        item.tags.toLowerCase().includes(searchText)
    );

    setFoods(results);
  };

  const isSaved = (food) => {
    const foodId = food.id || food.code;
    return savedItems.some((item) => (item.id || item.code) === foodId);
  };

  return (
    <Box>
      <Box
        sx={{
          minHeight: "380px",
          display: "flex",
          alignItems: "center",
          background:
            "linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url('https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1600&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          color: "white",
          textAlign: "center",
        }}
      >
        <Container>
          <Typography variant="h2" fontWeight="bold" gutterBottom>
            Grocery Store Finder
          </Typography>

          <Typography variant="h6" sx={{ mb: 4 }}>
            Search grocery products and save your favorites.
          </Typography>

          <Paper
            elevation={10}
            sx={{
              p: 2,
              display: "flex",
              gap: 2,
              borderRadius: 5,
              maxWidth: 900,
              mx: "auto",
            }}
          >
            <TextField
              label="Search milk, fruit, healthy, snack, drink..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              fullWidth
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            />

            <Button variant="contained" size="large" onClick={handleSearch}>
              Search
            </Button>
          </Paper>
        </Container>
      </Box>

      <Container sx={{ mt: 6 }}>
        <Typography variant="h4" fontWeight="bold" mb={2}>
          Search Products
        </Typography>

        {foods.length === 0 && (
          <Typography color="text.secondary">
            Search by product name or related words like healthy, breakfast,
            snack, drink, farm, sweet, fruit, dairy, rice, or bread.
          </Typography>
        )}

        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 3, mt: 4, pb: 6 }}>
          {foods.map((food) => (
            <FoodCard
              key={food.code}
              food={food}
              isSaved={isSaved(food)}
              onSave={(item) => dispatch(addSaved(item))}
              onRemove={(id) => dispatch(removeSaved(id))}
            />
          ))}
        </Box>
      </Container>
    </Box>
  );
}

export default SearchPage;