import {
  Truck,
  ShieldCheck,
  RotateCcw,
  MessageCircle,
} from "lucide-react";

const services = [
  {
    icon: Truck,
    title: "Fast Shipping",
    description: "Tracking available",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payments",
    description: "Safe & encrypted checkout",
  },
  {
    icon: RotateCcw,
    title: "Easy Returns",
    description: "Simple return process",
  },
  {
    icon: MessageCircle,
    title: "Customer Support",
    description: "We're here to help",
  },
];

export default function ServiceStrip() {
  return (
    <section className="border-b border-[#262626] bg-[#0a0a0a]">

      <div className="container-main">

        <div className="grid grid-cols-1 divide-y divide-[#262626] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">

          {services.map((service) => {

            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="flex items-center gap-4 px-0 py-6 sm:px-6 lg:py-8"
              >

                {/* Icon */}

                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#333333]">

                  <Icon
                    size={18}
                    strokeWidth={1.4}
                  />

                </div>

                {/* Text */}

                <div>

                  <h3 className="text-[10px] font-bold tracking-[0.12em] uppercase">
                    {service.title}
                  </h3>

                  <p className="mt-1 text-xs text-[#737373]">
                    {service.description}
                  </p>

                </div>

              </div>
            );
          })}

        </div>

      </div>

    </section>
  );
}