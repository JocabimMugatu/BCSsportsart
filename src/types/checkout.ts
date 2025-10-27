export interface ContactInformation {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}

export interface ShippingInformation {
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface CheckoutFormState {
  contact: ContactInformation;
  shipping: ShippingInformation;
  specialInstructions: string;
}
