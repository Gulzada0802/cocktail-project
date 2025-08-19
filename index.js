import express from "express";
import axios from "axios";

const app = express();
const port = 3000;
app.use(express.static("public"));

app.get("/", (req, res) => { 
  res.render("index.ejs");
});

app.post("/cocktail", async (req, res) => {
  try {
    const result = await axios.get(
      "https://www.thecocktaildb.com/api/json/v1/1/random.php"
    );
    const cocktail = result.data.drinks[0];
    const ingredients = [];

    for (let i = 1; i <= 15; i++) {
      const ingredient = cocktail[`strIngredient${i}`];
      if (ingredient) {
        ingredients.push(ingredient);
      }
    }
    res.render("index.ejs", {
      cocktailName: cocktail.strDrink,
      cocktailImageSrc: cocktail.strDrinkThumb,
      cocktailInstructions: cocktail.strInstructions,
      ingredients: ingredients,
    });
  } catch (error) {
    res.render("index.ejs", {
      cocktailName: cocktail.strDrink,
      cocktailImageSrc: cocktail.strDrinkThumb,
      cocktailInstructions: cocktail.strInstructions,
      ingredients: ingredients,
    });
  }
});

app.listen(port, () => {
  console.log(`Server running on port: ${port}`);
});
