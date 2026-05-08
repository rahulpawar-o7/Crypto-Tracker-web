import express from "express";
import axios from "axios";
import bodyParser from "body-parser";


// valid input
// bitcoin
// ethereum
// dogecoin
// litecoin
// solana

const app = express();
const port = 3000;

app.use(express.static("public"));
app.set("view engine", "ejs");

app.get("/", (req, res) => {
  res.render("index");
});

app.get("/search", async (req, res) => {
  const coin = req.query.coin;

  try {
    const response = await axios.get(
      `https://api.coingecko.com/api/v3/coins/${coin}`
    );

    res.render("result", { data: response.data });

  }  catch (error) {
    console.log(error.response?.data || error.message);
    res.send("Error fetching data");
  }
});


app.get("/chart", async (req, res) => {
  try {
    const response = await axios.get(
      "https://api.coingecko.com/api/v3/coins/bitcoin/market_chart",
      {
        params: {
          vs_currency: "usd",
          days: 7
        }
      }
    );

    const prices = response.data.prices;

    res.render("chart", { pricess :JSON.stringify(prices) });

  } catch (error) {
    console.log(error.message);
    res.send("Error fetching chart data");
  }
});




app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});