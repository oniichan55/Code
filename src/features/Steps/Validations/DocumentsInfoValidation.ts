import * as z from "zod";

export const documentsInfoSchema = z.object({
  selfieCard: z.string().optional(),
  selfieCardBack: z.string().optional(),
  cardFront: z.string().optional(),
  cardBack: z.string().optional(),
  dockRgOrCnh: z.string().optional(),
});

export type DocumentsInfoData = z.infer<typeof documentsInfoSchema>;

export const defaultDocumentsInfoValues: DocumentsInfoData = {
  selfieCard: "",
  selfieCardBack: "",
  cardFront: "",
  cardBack: "",
  dockRgOrCnh: "",
};
