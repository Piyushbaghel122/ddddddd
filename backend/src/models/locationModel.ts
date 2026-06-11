import mongoose, { Document } from "mongoose";

export interface ILocation extends Document {
  userId: mongoose.Types.ObjectId;
  country: string;
  state: string;
  city: string;
  address: string;
  latitude: number;
  longitude: number;
}

const locationSchema = new mongoose.Schema<ILocation>(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    country: {
      type: String,
      required: true,
      trim: true,
    },

    state: {
      type: String,
      required: true,
      trim: true,
    },

    city: {
      type: String,
      required: true,
      trim: true,
    },

    address: {
      type: String,
      trim: true,
    },

    latitude: {
      type: Number,
      required: true,
    },

    longitude: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const LocationModel = mongoose.model<ILocation>("loction", locationSchema)
export default LocationModel;