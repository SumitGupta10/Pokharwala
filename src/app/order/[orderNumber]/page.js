import Link from "next/link";
import crypto from "node:crypto";
import OrderView from "@/components/OrderView";
import { CheckIcon } from "@/components/Icons";
import { connectDb } from "@/lib/db";
import { publicOrder } from "@/lib/orders";
import { shipping } from "@/lib/site";
import { inr } from "@/lib/format";
import Order from "@/models/Order";
import { getT } from "@/lib/lang";

export const dynamic = "force-dynamic";
export async function generateMetadata() {
  const { t } = await getT();
  return { title: t("Your order", "आपका ऑर्डर"), robots: { index: false } };
}

function sameToken(a, b) {
  const x = Buffer.from(String(a || ""));
  const y = Buffer.from(String(b || ""));
  return x.length > 0 && x.length === y.length && crypto.timingSafeEqual(x, y);
}

export default async function OrderPage({ params, searchParams }) {
  const { orderNumber } = await params;
  const { t: token } = await searchParams;
  const { lang, t } = await getT();

  let order = null;
  let unavailable = false;
  try {
    await connectDb();
    const doc = await Order.findOne({ orderNumber: String(orderNumber).toUpperCase() }).lean();
    if (doc && sameToken(doc.accessToken, token)) order = JSON.parse(JSON.stringify(publicOrder(doc)));
  } catch {
    unavailable = true;
  }

  if (!order) {
    return (
      <div className="shell py-24 text-center">
        <h1 className="text-4xl font-semibold text-cream">{unavailable
            ? t("Order details are unavailable right now", "ऑर्डर की जानकारी अभी नहीं मिल पा रही है")
            : t("We could not open this order", "यह ऑर्डर नहीं खुल पाया")}
        </h1>
        <p className="mx-auto mt-4 max-w-md text-muted">
          {unavailable
            ? t(
                "Please try again in a minute. If you placed an order, it is safe.",
                "कृपया एक मिनट बाद फिर से कोशिश करें। अगर आपने ऑर्डर किया है, तो वह सुरक्षित है।"
              )
            : t(
                "Use your order number and mobile number on the Track Order page to see your order.",
                "अपना ऑर्डर देखने के लिए ऑर्डर ट्रैक करें पेज पर अपना ऑर्डर नंबर और मोबाइल नंबर डालें।"
              )}
        </p>
        <Link href="/track" className="btn btn-primary mt-8">{t("Track order", "ऑर्डर ट्रैक करें")}</Link>
      </div>
    );
  }

  const fresh = order.status === "confirmed";

  return (
    <div className="shell max-w-4xl pb-10 pt-12">
      {fresh && (
        <div className="mb-8 text-center">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-leaf text-white">
            <CheckIcon width={32} height={32} strokeWidth={2.6} />
          </span>
          <h1 className="mt-5 text-4xl font-semibold text-cream sm:text-5xl">
            {t(`Thank you, ${order.customerName?.split(" ")[0]}!`, `धन्यवाद, ${order.customerName?.split(" ")[0]}!`)}
          </h1>
          <p className="mx-auto mt-3 max-w-lg text-lg text-muted">
            {t(
              `Your order is placed. We will pack it and dispatch it in ${shipping.dispatchDays}. Pay ${inr(order.total)} in cash when it arrives.`,
              `आपका ऑर्डर हो गया है। हम इसे पैक करके ${shipping.dispatchDays.replace("working days", "कार्य दिवस")} में भेज देंगे। सामान पहुँचने पर ${inr(order.total)} नकद दीजिए।`
            )}
          </p>
        </div>
      )}
      {!fresh && <h1 className="mb-8 text-center text-4xl font-semibold text-cream">{t("Your order", "आपका ऑर्डर")}</h1>}

      <OrderView order={order} />

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link href="/shop" className="btn btn-ghost">{t("Continue shopping", "और खरीदारी करें")}</Link>
        <Link href="/track" className="btn btn-primary">{t("Track this order later", "यह ऑर्डर बाद में ट्रैक करें")}</Link>
      </div>
      <p className="mt-5 text-center text-sm text-muted">
        {lang === "hi" ? (
          <>
            अपना ऑर्डर नंबर <strong className="text-ink">{order.orderNumber}</strong> संभालकर रखें। ऑर्डर ट्रैक करने के लिए इसके साथ आपका मोबाइल नंबर चाहिए होगा।
          </>
        ) : (
          <>
            Save your order number <strong className="text-ink">{order.orderNumber}</strong>. You need it with your mobile number to track the order.
          </>
        )}
      </p>
    </div>
  );
}
