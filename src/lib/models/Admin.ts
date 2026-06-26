import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

const AdminSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    passwordHash: { type: String, required: true, select: false },
    role: { type: String, enum: ["admin", "teacher"], default: "admin" },
    lastLoginAt: { type: Date, default: null },
    deletedAt: { type: Date, default: null },
  },
  { timestamps: true },
);

AdminSchema.index({ email: 1 }, { unique: true, partialFilterExpression: { deletedAt: null } });

export const Admin: Model<InferSchemaType<typeof AdminSchema>> =
  models.Admin || model("Admin", AdminSchema);
