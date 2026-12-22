import Image from "next/image";
import { Phone, MessageCircle } from "lucide-react";

export default function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-16 bg-cream px-6 py-20 lg:px-[120px] lg:py-[100px]">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-12 flex flex-col items-center gap-4 text-center lg:mb-16">
          <div className="flex items-center gap-3">
            <span className="h-0.5 w-10 bg-gold" />
            <span className="text-sm font-medium tracking-[4px] text-gold">
              聯繫我們
            </span>
            <span className="h-0.5 w-10 bg-gold" />
          </div>
          <h2 className="font-serif-tc text-3xl font-bold tracking-[2px] text-brown md:text-[42px]">
            預約諮詢・量身訂製
          </h2>
          <p className="text-base text-brown-text">
            歡迎來電，我們將盡速與您聯繫
          </p>
        </div>

        {/* Body */}
        <div className="flex flex-col items-center gap-12">
          {/* Contact Info */}
          <div className="flex flex-col items-center gap-8">
            <div className="flex flex-col items-start gap-6">
              <h3 className="font-serif-tc text-2xl font-bold text-brown">
                聯繫我們
              </h3>
              {/* Phone */}
              <div className="flex items-center gap-4">
                <Phone className="h-6 w-6 shrink-0 text-gold" />
                <div className="flex flex-col gap-0.5">
                  <span className="text-[13px] text-tan">服務專線</span>
                  <a
                    href="tel:04-7552815"
                    className="text-lg font-semibold text-brown"
                  >
                    04-7552815
                  </a>
                </div>
              </div>
              {/* LINE */}
              <div className="flex items-start gap-4">
                <MessageCircle className="mt-0.5 h-6 w-6 shrink-0 text-gold" />
                <div className="flex flex-col gap-2">
                  <span className="text-[13px] text-tan">LINE 官方帳號</span>
                  <Image
                    src="https://qr-official.line.me/gs/M_446sdrma_GW.png?oat_content=qr"
                    alt="和東雕刻佛具行 LINE 官方帳號 QR Code"
                    width={176}
                    height={176}
                    className="w-44"
                  />
                  <a
                    href="https://lin.ee/8jQiAOa"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-lg font-semibold text-brown underline hover:text-gold"
                  >
                    加入 LINE 好友
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
