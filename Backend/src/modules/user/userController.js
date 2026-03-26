import User from "../user.js";

export const createUser = async (req, res) => {
  try {
    const user = await User.create({ name: "Ali" });
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};