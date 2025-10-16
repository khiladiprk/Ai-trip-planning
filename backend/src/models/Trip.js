import mongoose from 'mongoose';

const daySchema = new mongoose.Schema(
  {
    day: Number,
    title: String,
    activities: [
      {
        time: String,
        activity: String,
        location: String,
      },
    ],
  },
  { _id: false }
);

const tripSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, required: true, index: true },
    destination: { type: String, required: true },
    duration: { type: Number, required: true },
    budget: { type: String },
    interests: { type: String },
    itinerary: {
      destination: String,
      duration: Number,
      budget: String,
      days: [daySchema],
    },
  },
  { timestamps: true }
);

export const Trip = mongoose.model('Trip', tripSchema);


