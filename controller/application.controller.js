import Application from "../models/application.model.js";
// create
export const create = async (req, res) => {
  try {
    const data = await user.save({ name, email, password });
    if (!data) {
      return res.status(404).json({ message: "User not found" });
    }
    rsa.status(200).json({ user });
  } catch (error) {
    console.log(error.message);
    res.status(400).json({ message: "User not found " });
  }
};
// get user
export const getApplications = async (req, res) => {
  try {
    const apps = await Application.find({ user: req.user.id });
    res.json(apps);
  } catch (error) {
    console.log(error.message);
    res.status(400).json({ message: "User can'n be get" });
  }
};

// update user
export const updateStatus = async (req, res) => {
  try {
    const app = await Application.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true },
    );
    res.json(app);
  } catch (error) {
    console.log(error.message);
    res.status(400).json({ message: "User can't be update" });
  }
};
// delete user
export const deleteApplication = async (req, res) => {
  try {
    await Application.findByIdAndDelete(req.params.id);
    res.status(204).json({ message: "Application deleted successfully" });
  } catch (error) {
    console.log(error.message);
    res.status(400).json({ message: "User can't be deleted " });
  }
};
