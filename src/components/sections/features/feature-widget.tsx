import { CheckIcon, MessageCircleIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import type { FeatureWidget as FeatureWidgetKind } from "@/content/home";

const CARD = "rounded-2xl bg-white/95 p-4 text-[#111] shadow-[0_24px_60px_rgb(0_0_0/0.35)] backdrop-blur";

const BookingWidget = () => (
  <div className={cn(CARD, "w-72")}>
    <p className="text-small text-[#6b6f76]">March</p>
    <div className="mt-2 grid grid-cols-5 gap-1.5 text-center text-small">
      {["Mon 11", "Tue 12", "Wed 13", "Thu 14", "Fri 15"].map((day, index) => (
        <span
          key={day}
          className={cn("rounded-lg py-2", index === 2 ? "bg-[#111] text-white" : "bg-[#f1f2f4]")}
        >
          {day}
        </span>
      ))}
    </div>
    <div className="mt-3 grid grid-cols-3 gap-1.5 text-small">
      {["9:00", "10:30", "1:15", "2:45", "4:00", "5:30"].map((time) => (
        <span
          key={time}
          className={cn(
            "rounded-lg border py-2 text-center",
            time === "10:30" ? "border-[#111] font-medium" : "border-[#e3e5e8] text-[#6b6f76]",
          )}
        >
          {time}
        </span>
      ))}
    </div>
  </div>
);

const PaymentsWidget = () => (
  <div className={cn(CARD, "w-72")}>
    <div className="flex items-center justify-between text-small text-[#6b6f76]">
      <span>Deposit · Color consult</span>
      <span className="inline-flex items-center gap-1">
        <span className="size-1.5 rounded-full bg-lamp" />
        Secure
      </span>
    </div>
    <p className="mt-2 text-[2rem] leading-none font-medium tracking-[-0.04em]">$40.00</p>
    <div className="mt-4 grid grid-cols-3 gap-1.5 text-center text-small">
      {["Card", "Apple Pay", "Google Pay"].map((method, index) => (
        <span
          key={method}
          className={cn("rounded-lg py-2", index === 0 ? "bg-[#111] text-white" : "bg-[#f1f2f4]")}
        >
          {method}
        </span>
      ))}
    </div>
    <span className="mt-3 block rounded-lg bg-[#111] py-2.5 text-center text-small font-medium text-white">
      Pay $40.00
    </span>
  </div>
);

const InvoicesWidget = () => (
  <div className={cn(CARD, "w-80")}>
    <p className="text-small text-[#6b6f76]">Recent invoices</p>
    <ul className="mt-2 flex flex-col divide-y divide-[#eceef1] text-small">
      {[
        { id: "#0142", client: "Rivera Landscaping", amount: "$860.00", isPaid: true },
        { id: "#0141", client: "Chen & Co.", amount: "$1,240.00", isPaid: true },
        { id: "#0140", client: "Amelia Brooks", amount: "$320.00", isPaid: false },
      ].map((invoice) => (
        <li key={invoice.id} className="flex items-center justify-between py-2.5">
          <span className="flex flex-col">
            <span className="font-medium">{invoice.client}</span>
            <span className="text-[#6b6f76]">{invoice.id}</span>
          </span>
          <span className="flex flex-col items-end">
            <span className="font-medium">{invoice.amount}</span>
            <span className={invoice.isPaid ? "text-[#2e7d4f]" : "text-[#b26a00]"}>
              {invoice.isPaid ? "Paid" : "Due Mar 20"}
            </span>
          </span>
        </li>
      ))}
    </ul>
  </div>
);

const RemindersWidget = () => (
  <div className="flex w-80 flex-col gap-2">
    <div className={cn(CARD, "flex items-start gap-3 rounded-[1.25rem]")}>
      <MessageCircleIcon className="mt-0.5 size-5 shrink-0 text-[#6b6f76]" aria-hidden />
      <p className="text-small leading-snug">
        Hi Maya, see you tomorrow at 10:30 AM at Lumen. Reply C to confirm or R to reschedule.
      </p>
    </div>
    <div className="self-end rounded-[1.25rem] bg-[#2f6bff] px-4 py-2.5 text-small text-white shadow-[0_24px_60px_rgb(0_0_0/0.35)]">
      C
    </div>
    <div className={cn(CARD, "flex items-center gap-2 self-start rounded-full py-2 text-small")}>
      <CheckIcon className="size-4 text-[#2e7d4f]" aria-hidden />
      Confirmed for Tue 10:30 AM
    </div>
  </div>
);

const MembershipsWidget = () => (
  <div className="w-72 rounded-2xl bg-[#111] p-5 text-white shadow-[0_24px_60px_rgb(0_0_0/0.45)]">
    <div className="flex items-center justify-between text-small text-white/60">
      <span>Northside Strength</span>
      <span>Renews Apr 1</span>
    </div>
    <p className="mt-6 text-[1.75rem] leading-none font-light tracking-[-0.04em]">10-class pack</p>
    <div className="mt-4 flex gap-1">
      {Array.from({ length: 10 }, (_, index) => (
        <span key={index} className={cn("h-1.5 flex-1 rounded-full", index < 7 ? "bg-lamp" : "bg-white/20")} />
      ))}
    </div>
    <p className="mt-2 text-small text-white/60">7 classes left</p>
  </div>
);

const WebsiteWidget = () => (
  <div className="w-80 overflow-hidden rounded-xl bg-white text-[#111] shadow-[0_24px_60px_rgb(0_0_0/0.35)]">
    <div className="flex items-center gap-1.5 border-b border-[#eceef1] px-3 py-2">
      {[0, 1, 2].map((dot) => (
        <span key={dot} className="size-2 rounded-full bg-[#dfe1e5]" />
      ))}
      <span className="ml-2 flex-1 rounded-md bg-[#f1f2f4] px-2 py-0.5 text-[0.6875rem] text-[#6b6f76]">
        secondcup.coffee
      </span>
    </div>
    <div className="flex flex-col gap-3 p-4">
      <p className="font-serif text-[1.5rem] leading-none italic">Coffee classes on Saturdays</p>
      <p className="text-small text-[#6b6f76]">Latte art and home brewing workshops</p>
      <span className="self-start rounded-full bg-[#E07A3F] px-3 py-1.5 text-small font-medium text-[#2B1B13]">
        Book a class
      </span>
    </div>
  </div>
);

const WIDGETS: Record<FeatureWidgetKind, () => React.JSX.Element> = {
  booking: BookingWidget,
  payments: PaymentsWidget,
  invoices: InvoicesWidget,
  reminders: RemindersWidget,
  memberships: MembershipsWidget,
  website: WebsiteWidget,
};

type FeatureWidgetProps = {
  kind: FeatureWidgetKind;
};

export const FeatureWidget = ({ kind }: FeatureWidgetProps) => {
  const Widget = WIDGETS[kind];
  return <Widget />;
};
