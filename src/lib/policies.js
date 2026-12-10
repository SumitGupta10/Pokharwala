import { cod, shipping, site } from "./site";

// Starting drafts. Read each one and change it to match how you actually run the
// business before going live.
export const policies = {
  shipping: {
    title: "Shipping policy",
    sections: [
      ["Where we deliver", `We ship across India from ${site.origin} through courier partners and India Post. A few remote PIN codes may not be serviceable; if yours is one of them we will contact you and refund the order in full.`],
      ["Dispatch and delivery time", `Orders are packed and handed to the courier within ${shipping.dispatchDays} of the order being confirmed. Delivery usually takes ${shipping.deliveryDays} after dispatch, depending on your location. Delays caused by weather, strikes or courier issues are outside our control, but we will help you follow up.`],
      ["Delivery charges", `Delivery is free on orders above ₹${shipping.freeAbove}. For smaller orders a flat ₹${shipping.fee} is added at checkout. Bulk packs of 5 kg and 10 kg include shipping in their price.`],
      ["Cash on delivery", `All orders are cash on delivery. You pay the order amount in cash to the courier when the parcel is delivered. Cash on delivery is available up to ₹${cod.maxOrder.toLocaleString("en-IN")} per order. We may call you to confirm the order before dispatch, and may cancel orders we cannot confirm.`],
      ["Refusing a parcel", "Every parcel that is refused or returned costs us shipping both ways. Please order only if you intend to accept the delivery. We may decline future cash on delivery orders from numbers with repeated refusals."],
      ["Tracking","Once your order is shipped, the courier name and tracking number appear on the Track Order page. Use your order number and mobile number to see them."],
      ["Wrong or incomplete address", "Please check your address and PIN code before placing the order. If a parcel comes back to us because the address was wrong or nobody was available to receive it, we will contact you to arrange re-delivery; a re-shipping charge may apply."],
    ],
  },
  refunds: {
    title: "Returns, replacement and refund policy",
    sections: [
      ["Food products", "Makhana is a food product, so for hygiene reasons we cannot take back packs that were delivered in good condition."],
      ["Damaged, wrong or missing items", "If your parcel arrives damaged, tampered with, or with a wrong or missing item, tell us within 48 hours of delivery with your order number and clear photos of the parcel and the product. We will send a replacement or refund the affected items, whichever you prefer."],
      ["Quality concerns", "If you are unhappy with the quality of a pack, contact us within 48 hours of delivery with photos. We look at every case and will replace or refund where the product does not match what was described."],
      ["Cancellation", "You can cancel an order any time before it is dispatched by contacting us with your order number. Once the parcel has been handed to the courier it cannot be cancelled."],
      ["How refunds are paid", "Since orders are paid in cash on delivery, approved refunds are sent by UPI or bank transfer to an account you tell us. We usually send them within 5 to 7 working days of approval."],
    ],
  },
  privacy: {
    title: "Privacy policy",
    sections: [
      ["What we collect", "When you place an order or send an enquiry we collect your name, mobile number, delivery address and, if you provide it, your email address."],
      ["How we use it", "We use these details only to process and deliver your order, to send you updates about it, and to reply to your enquiries. We do not sell or rent your personal information."],
      ["Payments", "Orders are paid in cash on delivery. This website does not ask for or store any card, UPI or bank details."],
      ["Who we share it with", "We share your name, phone number, address and the amount to collect with the courier that delivers your parcel. We may disclose information if the law requires it."],
      ["Cookies and storage", "This website stores your cart in your browser so it is still there when you come back. We do not use advertising trackers."],
      ["Your choices", "You can ask us to correct or delete your personal details by contacting us. We keep order records for as long as tax and accounting rules require."],
    ],
  },
  terms: {
    title: "Terms and conditions",
    sections: [
      ["About these terms", `This website is operated by ${site.name}, ${site.address}. By placing an order you agree to these terms and to our shipping, refund and privacy policies.`],
      ["Products", "Makhana is a natural farm product. Size, colour and crunch vary slightly from batch to batch. Pack illustrations on this website are for representation; the actual pack may look different. Weights are net weight at the time of packing."],
      ["Prices and payment", "All prices are in Indian Rupees and include applicable taxes. Prices can change without notice, but the amount shown when you place the order is the amount you pay on delivery. Payment is by cash on delivery only."],
      ["Order acceptance", "We may cancel an order if a product is unavailable, the delivery PIN code cannot be serviced, or a pricing mistake has occurred. In that case you receive a full refund."],
      ["Allergy and health", "Flavoured products may contain milk solids and spices, and are packed in a facility that also handles nuts. Please read the pack label. Nutrition information on this website is approximate and is not medical advice."],
      ["Liability", "Our liability for any order is limited to the amount you paid for that order."],
      ["Governing law", "These terms are governed by the laws of India. Courts in Madhubani, Bihar have jurisdiction over any dispute."],
    ],
  },
};
