import { z } from "zod";

export const schemaValidationFilter = z.object({
  status: z.string().optional(),
});

export type SchemaValidationFilter = z.infer<typeof schemaValidationFilter>;

export const defaultValuesFilter: SchemaValidationFilter = {
  status: "",
};
