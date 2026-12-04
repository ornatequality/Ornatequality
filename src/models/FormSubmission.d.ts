import type { Model } from "mongoose";

export type FormSubmissionDoc = {
  _id: unknown;
  formType: string;
  source?: string;
  service?: string;
  name: string;
  email?: string;
  phone: string;
  city?: string;
  message: string;
  createdAt?: Date;
  updatedAt?: Date;
};

declare const FormSubmission: Model<FormSubmissionDoc>;
export default FormSubmission;
