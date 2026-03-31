const express = require("express");
const Favourite = require("../models/Favourite");
const requireAuth = require("../middleware/auth");

const router = express.Router();

router.use(requireAuth);

router.get("/", async (req, res) => {
  try {
    const favs = await Favourite.find({ user: req.user.id })
      .sort({ createdAt: -1 })
      .lean();
    return res.json({ favourites: favs });
  } catch (err) {
    console.error("[getFavourites]", err);
    return res.status(500).json({ error: "Could not fetch favourites." });
  }
});

router.post("/", async (req, res) => {
  try {
    const { propertyId, title, location, price, beds, baths, sqft, imageUrl, tag } =
      req.body;

    if (!propertyId || !title || !location || !price || !beds || !baths || !sqft || !imageUrl) {
      return res.status(422).json({ error: "All property fields are required." });
    }

    const fav = await Favourite.create({
      user: req.user.id,
      propertyId,
      title,
      location,
      price,
      beds,
      baths,
      sqft,
      imageUrl,
      tag: tag || null,
    });

    return res.status(201).json({ message: "Added to favourites.", favourite: fav });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ error: "Property is already in your favourites." });
    }
    console.error("[addFavourite]", err);
    return res.status(500).json({ error: "Could not add to favourites." });
  }
});


router.delete("/:propertyId", async (req, res) => {
  try {
    const deleted = await Favourite.findOneAndDelete({
      user: req.user.id,           
      propertyId: req.params.propertyId,
    });

    if (!deleted) {
      return res.status(404).json({ error: "Favourite not found." });
    }

    return res.json({ message: "Removed from favourites." });
  } catch (err) {
    console.error("[removeFavourite]", err);
    return res.status(500).json({ error: "Could not remove favourite." });
  }
});

module.exports = router;
