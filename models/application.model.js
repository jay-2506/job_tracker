import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  company: String,
  role: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ["APPLIED", "INTERVIEW", "OFFER", "REJECTED"],
  },
  appliedDate: Date,
  interviewDate: Date,
  salaryExpected: {
    type: Number,
  },
  notes: {
    type: String,
  },
});

export default mongoose.model("Application", applicationSchema);
