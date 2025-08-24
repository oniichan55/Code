import * as z from "zod";

export const addressInfoSchema = z.object({
  zipCode: z.string().optional(),
  address: z.string().optional(),
  houseNumber: z.string().optional(),
  district: z.string().optional(),
  city: z.string().optional(),
  complement: z.string().optional(),
  state: z.string().optional(),
});

export type AddressInfoData = z.infer<typeof addressInfoSchema>;

export const defaultAddressInfoValues: AddressInfoData = {
  zipCode: "",
  address: "",
  houseNumber: "",
  district: "",
  city: "",
  complement: "",
  state: "",
};
