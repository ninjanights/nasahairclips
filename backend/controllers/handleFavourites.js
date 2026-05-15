import Apoduser from "../models/user.js";

// handle add fav
export const handleAddFav = async (req, res) => {
  try {
    const { date, title, url, thumbnail_url, fullUrl, media_type } = req.body;
    const user = await Apoduser.findById(req.user.id);

    if (!user) return res.status(404).json({ message: "User not found" });

    user.favourite.push({ date, title, url, thumbnail_url, fullUrl, media_type });
    await user.save();

    res
      .status(201)
      .json({ message: "Added to favourites", favouriteList: user.favourite });
  } catch (e) {
    res.status(500).json({
      error: e.message,
    });
  }
};

// remove fav
export const handleRemoveFav = async (req, res) => {
  try {
    const { date } = req.body;
    const user = await Apoduser.findById(req.user.id);

    user.favourite = user.favourite.filter((fav) => fav.date !== date);
    await user.save();

    res.status(200).json({
      message: "Removed from favourites",
      favouriteList: user.favourite,
    });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

// handle show fav list
export const handleShowFav = async (req, res) => {
  try {
    const user = await Apoduser.findById(req.user.id);
    res.json({ favouriteList: user.favourite });
  } catch (e) {
    res.status(500).json({
      error: e.message,
    });
  }
};
