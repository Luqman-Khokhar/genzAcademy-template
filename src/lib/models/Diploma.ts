import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

export const DIPLOMA_SOURCES = ["excel", "pdf"] as const;
export type DiplomaSource = (typeof DIPLOMA_SOURCES)[number];

const DiplomaSchema = new Schema(
  {
    regNo: { type: String, required: true, trim: true, uppercase: true },
    studentName: { type: String, required: true, trim: true },
    fatherName: { type: String, trim: true, default: "" },
    course: { type: String, required: true, trim: true },
    duration: { type: String, trim: true, default: "" },
    award: { type: String, trim: true, default: "Diploma" },
    grade: { type: String, trim: true, default: "" },
    obtainedMarks: { type: Number, default: null },
    totalMarks: { type: Number, default: null },
    issuedAt: { type: Date, required: true },
    source: { type: String, enum: DIPLOMA_SOURCES, required: true },
    /** Relative path inside UPLOAD_DIR for uploaded PDFs. */
    pdfFile: { type: String, default: null },
    importBatch: { type: String, default: null },
    deletedAt: { type: Date, default: null },
  },
  { timestamps: true },
);

DiplomaSchema.index({ regNo: 1 }, { unique: true, partialFilterExpression: { deletedAt: null } });
DiplomaSchema.index({ source: 1, createdAt: -1 });

export type DiplomaDoc = InferSchemaType<typeof DiplomaSchema> & { _id: unknown };

export const Diploma: Model<InferSchemaType<typeof DiplomaSchema>> =
  models.Diploma || model("Diploma", DiplomaSchema);
