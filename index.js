import express from "express";
import axios from "axios";
import bodyParser from "body-parser";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const port = 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(bodyParser.urlencoded({extended: true}));
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");

app.get("/",async (req,res)=>{
    try{
        const list = await axios.get("https://www.thecocktaildb.com/api/json/v1/1/filter.php?a=Alcoholic");
        const drinks = list.data.drinks;
        const randomDrink = drinks[Math.floor(Math.random()*drinks.length)];

        const detail = await axios.get(`https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${randomDrink.idDrink}`);

        res.render("index", {data:  detail.data.drinks[0], error:null});
    }catch(error){
        console.error(error);
        res.render("index", {data:null,error: "API error"});
    }
});

app.get("/non-alcoholic", async (req,res)=>{
    try{
        const list = await axios.get("https://www.thecocktaildb.com/api/json/v1/1/filter.php?a=Non_Alcoholic");
        const drinks = list.data.drinks;

        const randomDrink = drinks[Math.floor(Math.random()*drinks.length)];
        const detail = await axios.get(`https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${randomDrink.idDrink}`);
        res.render("index",{data:detail.data.drinks[0], error:null});
    }catch (error){
        console.error(error);
        res.render("index",{data:null, error:"API error"})
    }
})

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});