import Illness from "../models/Illness.js";

// @desc    Search illnesses
// @route   GET /api/illness
// @access  Protected (Doctor)
export const searchIllnesses = async (req, res) => {
  try {
    const { q } = req.query;

    if (!q) {
      return res.json([]);
    }

    const illnesses = await Illness.find({
      name: { $regex: q, $options: "i" }
    })
      .limit(10)
      .select("name code");

    res.json(illnesses);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
