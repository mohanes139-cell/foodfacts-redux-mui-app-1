import { useSelector, useDispatch } from "react-redux";
import { removeSaved } from "../features/saved/savedSlice";
import FoodCard from "../components/FoodCard";
import { Box, Container, Typography, Paper } from "@mui/material";
function SavedPage() {
  const savedItems = useSelector((state) => state.saved);
  const dispatch = useDispatch();
  return (
    <Container sx={{ mt: 5 }}>
      <Paper elevation={3} sx={{ p: 4, borderRadius: 4, mb: 3 }}>
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Saved Foods
        </Typography>
        <Typography color="text.secondary">
          Your saved foods remain here even after refreshing the browser.
        </Typography>
      </Paper>
      {savedItems.length === 0 ? (
        <Typography>No saved foods yet.</Typography>
      ) : (
        <Box sx={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
          {savedItems.map((food) => (
            <FoodCard
              key={food.id || food.code}
              food={food}
              isSaved={true}
              onRemove={(id) => dispatch(removeSaved(id))}
            />
          ))}
        </Box>
      )}
    </Container>
  );
}
export default SavedPage;