import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";
import { COURSE_KINDS } from "../constants";

const ModuleSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    meta: { type: String, trim: true, default: "" },
    topics: { type: [String], default: [] },
  },
  { _id: false },
);

const FaqSchema = new Schema(
  {
    question: { type: String, required: true, trim: true },
    answer: { type: String, required: true, trim: true },
  },
  { _id: false },
);

const CourseSchema = new Schema(
  {
    slug: { type: String, required: true, trim: true, lowercase: true },
    code: { type: String, required: true, trim: true, uppercase: true, maxlength: 4 },
    title: { type: String, required: true, trim: true },
    kind: { type: String, enum: COURSE_KINDS, required: true },
    description: { type: String, trim: true, default: "" },
    overview: { type: String, trim: true, default: "" },
    duration: { type: String, trim: true, default: "" },
    fee: { type: String, trim: true, default: "" },
    color: { type: String, trim: true, default: "#2B1B6B" },
    students: { type: Number, default: 0, min: 0 },
    live: { type: Boolean, default: true },
    nextBatch: { type: String, trim: true, default: "" },
    classSize: { type: String, trim: true, default: "" },
    timings: { type: String, trim: true, default: "Morning · Evening" },
    modules: { type: [ModuleSchema], default: [] },
    faqs: { type: [FaqSchema], default: [] },
    sortOrder: { type: Number, default: 0 },
    deletedAt: { type: Date, default: null },
  },
  { timestamps: true },
);

// Slugs stay unique among non-deleted courses only.
CourseSchema.index({ slug: 1 }, { unique: true, partialFilterExpression: { deletedAt: null } });
CourseSchema.index({ live: 1, deletedAt: 1, sortOrder: 1 });

export type CourseDoc = InferSchemaType<typeof CourseSchema> & { _id: unknown };

export const Course: Model<InferSchemaType<typeof CourseSchema>> =
  models.Course || model("Course", CourseSchema);
