import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { useEffect, useMemo, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import type { CheckoutFormState } from "../types/checkout";
import { createPaymentIntent } from "../services/stripe";
import { formatCurrency } from "../utils/format";

const initialFormState: CheckoutFormState = {
  contact: {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  },
  shipping: {
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    postalCode: "",
    country: "United States",
  },
  specialInstructions: "",
};

const steps = ["Contact", "Shipping", "Payment"] as const;

type Step = (typeof steps)[number];

const publishableKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY;

export function CheckoutPage() {
  const { items, totals, clearCart } = useCart();
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();

  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [formState, setFormState] = useState<CheckoutFormState>(initialFormState);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);

  useEffect(() => {
    setErrors((prevErrors) => {
      if (!Object.keys(prevErrors).length) {
        return prevErrors;
      }
      return {};
    });
  }, [currentStepIndex]);

  const currentStep = steps[currentStepIndex];

  const orderSummary = useMemo(
    () => ({
      subtotal: formatCurrency(totals.subtotal),
      shipping: formatCurrency(totals.shipping),
      tax: formatCurrency(totals.tax),
      total: formatCurrency(totals.total),
    }),
    [totals],
  );

  const validateContact = () => {
    const nextErrors: Record<string, string> = {};
    const { firstName, lastName, email, phone } = formState.contact;

    if (!firstName.trim()) nextErrors.firstName = "First name is required.";
    if (!lastName.trim()) nextErrors.lastName = "Last name is required.";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (!phone.trim() || phone.replace(/\D/g, "").length < 10) {
      nextErrors.phone = "Enter a valid phone number.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const validateShipping = () => {
    const nextErrors: Record<string, string> = {};
    const { addressLine1, city, state, postalCode, country } = formState.shipping;

    if (!addressLine1.trim()) nextErrors.addressLine1 = "Address is required.";
    if (!city.trim()) nextErrors.city = "City is required.";
    if (!state.trim()) nextErrors.state = "State/Province is required.";
    if (!postalCode.trim()) nextErrors.postalCode = "Postal code is required.";
    if (!country.trim()) nextErrors.country = "Country is required.";

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    const validators: Record<Step, () => boolean> = {
      Contact: validateContact,
      Shipping: validateShipping,
      Payment: () => true,
    };

    const isValid = validators[currentStep]();
    if (isValid) {
      setCurrentStepIndex((index) => Math.min(index + 1, steps.length - 1));
    }
  };

  const handleBack = () => {
    setCurrentStepIndex((index) => Math.max(index - 1, 0));
  };

  const handleInputChange = (
    section: "contact" | "shipping",
    field: string,
    value: string,
  ) => {
    setFormState((prevState) => ({
      ...prevState,
      [section]: {
        ...prevState[section],
        [field]: value,
      },
    }));
  };

  const handleSubmit = async () => {
    if (!items.length) {
      return;
    }

    if (currentStep !== "Payment") {
      handleNext();
      return;
    }

    setPaymentError(null);

    const orderItems = items.map((item) => ({ ...item }));

    if (!stripe || !elements || !publishableKey) {
      setIsProcessingPayment(true);
      setTimeout(() => {
        completeOrder(orderItems, true);
      }, 1200);
      return;
    }

    const cardElement = elements.getElement(CardElement);

    if (!cardElement) {
      setPaymentError("Payment form is not ready yet. Please try again.");
      return;
    }

    setIsProcessingPayment(true);

    const { clientSecret, errorMessage } = await createPaymentIntent(
      orderItems,
      formState.contact,
      formState.shipping,
    );

    if (errorMessage) {
      setPaymentError(errorMessage);
      setIsProcessingPayment(false);
      return;
    }

    if (!clientSecret) {
      setTimeout(() => {
        completeOrder(orderItems, true);
      }, 1200);
      return;
    }

    const result = await stripe.confirmCardPayment(clientSecret, {
      payment_method: {
        card: cardElement,
        billing_details: {
          name: `${formState.contact.firstName} ${formState.contact.lastName}`.trim(),
          email: formState.contact.email,
          phone: formState.contact.phone,
        },
      },
      shipping: {
        name: `${formState.contact.firstName} ${formState.contact.lastName}`.trim(),
        phone: formState.contact.phone,
        address: {
          line1: formState.shipping.addressLine1,
          line2: formState.shipping.addressLine2 || undefined,
          city: formState.shipping.city,
          state: formState.shipping.state,
          postal_code: formState.shipping.postalCode,
          country: formState.shipping.country,
        },
      },
    });

    if (result.error) {
      setPaymentError(result.error.message ?? "Payment could not be completed.");
      setIsProcessingPayment(false);
      return;
    }

    if (result.paymentIntent?.status === "succeeded") {
      completeOrder(orderItems, false);
      return;
    }

    setPaymentError("Payment status unknown. Please contact support.");
    setIsProcessingPayment(false);
  };

  const completeOrder = (orderItems: typeof items, simulated: boolean) => {
    const orderNumber = `BCS-${Date.now().toString(36).toUpperCase()}`;
    const orderTotals = { ...totals };

    clearCart();
    setIsProcessingPayment(false);

    navigate("/order-confirmation", {
      replace: true,
      state: {
        orderNumber,
        contact: formState.contact,
        shipping: formState.shipping,
        items: orderItems,
        totals: orderTotals,
        simulated,
      },
    });
  };

  if (!items.length) {
    return <Navigate to="/products" replace />;
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="mb-8">
        <p className="font-heading text-sm uppercase tracking-[0.45em] text-garnet/60">Secure Checkout</p>
        <h1 className="mt-3 font-heading text-3xl uppercase tracking-[0.2em] text-garnet">
          Finish Your Championship Order
        </h1>
      </div>

      <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-10">
          <ol className="flex flex-wrap gap-3">
            {steps.map((step, index) => (
              <li
                key={step}
                className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] ${
                  index === currentStepIndex
                    ? "bg-garnet text-gold"
                    : index < currentStepIndex
                    ? "bg-gold/20 text-garnet"
                    : "bg-white text-garnet/60"
                }`}
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full border border-current text-[0.7rem]">
                  {index + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>

          {currentStep === "Contact" && (
            <section className="space-y-6 rounded-3xl border border-garnet/10 bg-white p-8 shadow-lg shadow-gold/10">
              <h2 className="font-heading text-lg uppercase tracking-[0.3em] text-garnet">
                Contact Information
              </h2>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.3em] text-garnet/60">
                    First Name
                  </label>
                  <input
                    type="text"
                    value={formState.contact.firstName}
                    onChange={(event) => handleInputChange("contact", "firstName", event.target.value)}
                    className={`mt-2 w-full rounded-2xl border px-4 py-3 text-sm text-garnet focus:outline-none focus:ring-2 focus:ring-gold ${
                      errors.firstName ? "border-red-400" : "border-garnet/20"
                    }`}
                  />
                  {errors.firstName && <p className="mt-2 text-xs text-red-500">{errors.firstName}</p>}
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.3em] text-garnet/60">
                    Last Name
                  </label>
                  <input
                    type="text"
                    value={formState.contact.lastName}
                    onChange={(event) => handleInputChange("contact", "lastName", event.target.value)}
                    className={`mt-2 w-full rounded-2xl border px-4 py-3 text-sm text-garnet focus:outline-none focus:ring-2 focus:ring-gold ${
                      errors.lastName ? "border-red-400" : "border-garnet/20"
                    }`}
                  />
                  {errors.lastName && <p className="mt-2 text-xs text-red-500">{errors.lastName}</p>}
                </div>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.3em] text-garnet/60">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={formState.contact.email}
                    onChange={(event) => handleInputChange("contact", "email", event.target.value)}
                    className={`mt-2 w-full rounded-2xl border px-4 py-3 text-sm text-garnet focus:outline-none focus:ring-2 focus:ring-gold ${
                      errors.email ? "border-red-400" : "border-garnet/20"
                    }`}
                  />
                  {errors.email && <p className="mt-2 text-xs text-red-500">{errors.email}</p>}
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.3em] text-garnet/60">
                    Phone
                  </label>
                  <input
                    type="tel"
                    value={formState.contact.phone}
                    onChange={(event) => handleInputChange("contact", "phone", event.target.value)}
                    className={`mt-2 w-full rounded-2xl border px-4 py-3 text-sm text-garnet focus:outline-none focus:ring-2 focus:ring-gold ${
                      errors.phone ? "border-red-400" : "border-garnet/20"
                    }`}
                  />
                  {errors.phone && <p className="mt-2 text-xs text-red-500">{errors.phone}</p>}
                </div>
              </div>
            </section>
          )}

          {currentStep === "Shipping" && (
            <section className="space-y-6 rounded-3xl border border-garnet/10 bg-white p-8 shadow-lg shadow-gold/10">
              <h2 className="font-heading text-lg uppercase tracking-[0.3em] text-garnet">
                Shipping Details
              </h2>
              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.3em] text-garnet/60">
                    Address Line 1
                  </label>
                  <input
                    type="text"
                    value={formState.shipping.addressLine1}
                    onChange={(event) => handleInputChange("shipping", "addressLine1", event.target.value)}
                    className={`mt-2 w-full rounded-2xl border px-4 py-3 text-sm text-garnet focus:outline-none focus:ring-2 focus:ring-gold ${
                      errors.addressLine1 ? "border-red-400" : "border-garnet/20"
                    }`}
                  />
                  {errors.addressLine1 && <p className="mt-2 text-xs text-red-500">{errors.addressLine1}</p>}
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.3em] text-garnet/60">
                    Address Line 2 (optional)
                  </label>
                  <input
                    type="text"
                    value={formState.shipping.addressLine2}
                    onChange={(event) => handleInputChange("shipping", "addressLine2", event.target.value)}
                    className="mt-2 w-full rounded-2xl border border-garnet/20 px-4 py-3 text-sm text-garnet focus:outline-none focus:ring-2 focus:ring-gold"
                  />
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.3em] text-garnet/60">
                      City
                    </label>
                    <input
                      type="text"
                      value={formState.shipping.city}
                      onChange={(event) => handleInputChange("shipping", "city", event.target.value)}
                      className={`mt-2 w-full rounded-2xl border px-4 py-3 text-sm text-garnet focus:outline-none focus:ring-2 focus:ring-gold ${
                        errors.city ? "border-red-400" : "border-garnet/20"
                      }`}
                    />
                    {errors.city && <p className="mt-2 text-xs text-red-500">{errors.city}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.3em] text-garnet/60">
                      State / Province
                    </label>
                    <input
                      type="text"
                      value={formState.shipping.state}
                      onChange={(event) => handleInputChange("shipping", "state", event.target.value)}
                      className={`mt-2 w-full rounded-2xl border px-4 py-3 text-sm text-garnet focus:outline-none focus:ring-2 focus:ring-gold ${
                        errors.state ? "border-red-400" : "border-garnet/20"
                      }`}
                    />
                    {errors.state && <p className="mt-2 text-xs text-red-500">{errors.state}</p>}
                  </div>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.3em] text-garnet/60">
                      Postal Code
                    </label>
                    <input
                      type="text"
                      value={formState.shipping.postalCode}
                      onChange={(event) => handleInputChange("shipping", "postalCode", event.target.value)}
                      className={`mt-2 w-full rounded-2xl border px-4 py-3 text-sm text-garnet focus:outline-none focus:ring-2 focus:ring-gold ${
                        errors.postalCode ? "border-red-400" : "border-garnet/20"
                      }`}
                    />
                    {errors.postalCode && <p className="mt-2 text-xs text-red-500">{errors.postalCode}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.3em] text-garnet/60">
                      Country
                    </label>
                    <input
                      type="text"
                      value={formState.shipping.country}
                      onChange={(event) => handleInputChange("shipping", "country", event.target.value)}
                      className={`mt-2 w-full rounded-2xl border px-4 py-3 text-sm text-garnet focus:outline-none focus:ring-2 focus:ring-gold ${
                        errors.country ? "border-red-400" : "border-garnet/20"
                      }`}
                    />
                    {errors.country && <p className="mt-2 text-xs text-red-500">{errors.country}</p>}
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.3em] text-garnet/60">
                    Special Instructions
                  </label>
                  <textarea
                    value={formState.specialInstructions}
                    onChange={(event) =>
                      setFormState((prevState) => ({
                        ...prevState,
                        specialInstructions: event.target.value,
                      }))
                    }
                    rows={4}
                    className="mt-2 w-full rounded-2xl border border-garnet/20 px-4 py-3 text-sm text-garnet focus:outline-none focus:ring-2 focus:ring-gold"
                    placeholder="Add custom inscription requests, framing notes, or delivery preferences."
                  />
                </div>
              </div>
            </section>
          )}

          {currentStep === "Payment" && (
            <section className="space-y-6 rounded-3xl border border-garnet/10 bg-white p-8 shadow-lg shadow-gold/10">
              <h2 className="font-heading text-lg uppercase tracking-[0.3em] text-garnet">Secure Payment</h2>
              {!publishableKey && (
                <div className="rounded-2xl border border-gold/50 bg-gold/10 p-4 text-xs text-garnet">
                  Stripe publishable key is not configured. We will simulate a successful order for testing. Add <code>VITE_STRIPE_PUBLISHABLE_KEY</code> and <code>VITE_STRIPE_PAYMENT_INTENT_URL</code> to enable live payments.
                </div>
              )}
              <div className="space-y-4 text-sm text-garnet/70">
                <p>Enter your payment details below. All transactions are encrypted and processed securely through Stripe.</p>
                {publishableKey ? (
                  <div className="rounded-2xl border border-garnet/20 bg-[#faf8f3] p-4">
                    <CardElement
                      options={{
                        style: {
                          base: {
                            fontSize: "16px",
                            color: "#782F40",
                            fontFamily: "Inter, sans-serif",
                          },
                          invalid: {
                            color: "#ef4444",
                          },
                        },
                      }}
                    />
                  </div>
                ) : (
                  <div className="rounded-2xl border border-garnet/20 bg-[#faf8f3] p-4 text-sm text-garnet/70">
                    <p>
                      Provide your preferred payment method details when you contact us. Once Stripe keys are configured, this section will display a secure card entry field.
                    </p>
                  </div>
                )}
              </div>

              {paymentError && <p className="text-xs text-red-500">{paymentError}</p>}

              <div className="flex flex-wrap gap-3 pt-2 text-xs text-garnet/60">
                <span>Secure SSL Encryption</span>
                <span>•</span>
                <span>Orders ship insured with signature confirmation</span>
              </div>
            </section>
          )}

          <div className="flex flex-wrap gap-4">
            {currentStepIndex > 0 && (
              <button
                type="button"
                onClick={handleBack}
                className="rounded-full border border-garnet/30 px-5 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-garnet transition hover:bg-garnet/10"
                disabled={isProcessingPayment}
              >
                Back
              </button>
            )}
            {currentStepIndex < steps.length - 1 ? (
              <button
                type="button"
                onClick={handleNext}
                className="rounded-full border border-gold/60 bg-garnet px-6 py-3 text-xs font-semibold uppercase tracking-[0.35em] text-gold transition hover:bg-garnet/90"
              >
                Continue
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                className="flex items-center justify-center gap-3 rounded-full border border-gold/60 bg-garnet px-6 py-3 text-xs font-semibold uppercase tracking-[0.35em] text-gold transition hover:bg-garnet/90 disabled:cursor-not-allowed disabled:opacity-60"
                disabled={isProcessingPayment}
              >
                {isProcessingPayment ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-gold/40 border-t-gold" aria-hidden />
                    Processing
                  </>
                ) : (
                  "Place Order"
                )}
              </button>
            )}
          </div>
        </div>

        <aside className="space-y-6">
          <div className="rounded-3xl border border-garnet/10 bg-white p-8 shadow-lg shadow-gold/10">
            <h2 className="font-heading text-lg uppercase tracking-[0.3em] text-garnet">Order Summary</h2>
            <ul className="mt-6 space-y-4">
              {items.map((item) => (
                <li key={item.id} className="flex justify-between gap-3 text-sm text-garnet/80">
                  <div>
                    <p className="font-semibold text-garnet">{item.name}</p>
                    <p className="text-xs text-garnet/60">Qty {item.quantity}</p>
                  </div>
                  <span>{formatCurrency(item.price * item.quantity)}</span>
                </li>
              ))}
            </ul>
            <dl className="mt-6 space-y-2 text-sm text-garnet/80">
              <div className="flex justify-between">
                <dt>Subtotal</dt>
                <dd>{orderSummary.subtotal}</dd>
              </div>
              <div className="flex justify-between">
                <dt>Shipping</dt>
                <dd>{orderSummary.shipping}</dd>
              </div>
              <div className="flex justify-between">
                <dt>Tax</dt>
                <dd>{orderSummary.tax}</dd>
              </div>
              <div className="flex justify-between border-t border-garnet/10 pt-3 text-sm font-semibold text-garnet">
                <dt>Total</dt>
                <dd>{orderSummary.total}</dd>
              </div>
            </dl>
          </div>

          <div className="rounded-3xl border border-garnet/10 bg-[#faf8f3] p-6 text-sm text-garnet/70">
            <p className="font-semibold text-garnet">White-Glove Fulfillment</p>
            <ul className="mt-3 space-y-2">
              <li>• Signature confirmation & insured shipping</li>
              <li>• Certificates of authenticity in every order</li>
              <li>• Dedicated support for collectors and gifting</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
