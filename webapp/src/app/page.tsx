import { PracticePronunciation } from "@/components/practice-pronunciation";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 via-white to-emerald-100/40 text-emerald-950">
      <div className="relative isolate overflow-hidden bg-emerald-600/10">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_rgba(16,185,129,0.2),_transparent_55%),radial-gradient(ellipse_at_bottom,_rgba(56,189,248,0.15),_transparent_55%)]" />
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-6 py-16 text-center sm:px-12 lg:flex-row lg:items-end lg:justify-between lg:py-24 lg:text-left">
          <div className="space-y-4">
            <span className="inline-block rounded-full bg-emerald-600/10 px-4 py-1 text-sm font-semibold text-emerald-700">
              শান্তির অভিবাদন
            </span>
            <h1 className="text-4xl font-bold tracking-tight text-emerald-900 sm:text-5xl lg:text-6xl">
              আসসালামু আলাইকুম
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-emerald-900/80">
              ইসলামী সংস্কৃতির সবচেয়ে পরিচিত শুভেচ্ছা যার অর্থ “আপনার উপর শান্তি
              বর্ষিত হোক।” প্রতিটি সাক্ষাতে উষ্ণতা, দোয়া এবং ভ্রাতৃত্ব ছড়িয়ে দেয়।
            </p>
            <div className="flex flex-col items-center gap-4 text-sm text-emerald-900/90 sm:flex-row sm:items-center">
              <div className="rounded-2xl bg-white/80 px-4 py-2 shadow-sm shadow-emerald-200/60 backdrop-blur">
                <p className="font-semibold text-emerald-700">
                  উচ্চারণ: <span className="font-normal">আস-সা-লা-মু আ-লাই-কুম</span>
                </p>
              </div>
              <div className="rounded-2xl bg-white/80 px-4 py-2 shadow-sm shadow-emerald-200/60 backdrop-blur">
                <p>
                  প্রতিউত্তর:{" "}
                  <span className="font-semibold text-emerald-700">
                    ওয়া আলাইকুমুস সালাম
                  </span>
                </p>
              </div>
            </div>
          </div>
          <div className="w-full max-w-md rounded-3xl border border-white/60 bg-white/80 p-6 text-left shadow-xl shadow-emerald-200/50 backdrop-blur">
            <p className="text-sm uppercase tracking-[0.3em] text-emerald-500">
              Peace Manifesto
            </p>
            <p className="mt-4 text-lg leading-relaxed text-emerald-900/80">
              প্রত্যেকটি “আসসালামু আলাইকুম” এক সময়ে এক ব্যক্তি করে পৃথিবীতে শান্তির
              বীজ বপন করে। পরিবার, বন্ধু কিংবা অপরিচিত—যেই হোক না কেন, এই অভিবাদন
              হৃদয়ে সম্পর্কের সেতু গড়ে তোলে।
            </p>
            <p className="mt-6 text-base font-medium text-emerald-700">
              “সালাম প্রচার করো, ভালোবাসা ছড়াবে।” — নবী মুহাম্মদ ﷺ
            </p>
          </div>
        </div>
      </div>

      <main className="mx-auto flex max-w-5xl flex-col gap-16 px-6 py-16 sm:px-10 lg:px-0">
        <section className="space-y-6">
          <h2 className="text-3xl font-semibold text-emerald-900">
            এর অর্থ ও অনুধাবন
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                title: 'আল্লাহর দোয়া',
                description:
                  'এই শুভেচ্ছা আসলে আল্লাহর পক্ষ থেকে শান্তি ও রহমত প্রার্থনা করা। এটি কেবল সামাজিক সৌজন্য নয়, বরং অন্যের জন্য কল্যাণকামনা।',
              },
              {
                title: 'ভ্রাতৃত্বের বন্ধন',
                description:
                  'যেখানেই এই শব্দ উচ্চারিত হয়, সেখানে একটি অদৃশ্য নিরাপত্তা ঘোষণা হয় — “আমি তোমার জন্য শান্তি কামনা করছি, তুমি আমার ভাই বা বোন।”',
              },
              {
                title: 'ইবাদতের অংশ',
                description:
                  'প্রিয় নবী ﷺ সালাম দেওয়া ও এর উত্তরকে ইবাদতের অংশ হিসেবে শিখিয়েছেন। প্রতিবার উচ্চারণে সওয়াব ও দ্বীনচর্চা উভয়ই জড়িত।',
              },
            ].map((item) => (
              <article
                key={item.title}
                className="group rounded-3xl border border-emerald-200/60 bg-white/70 p-6 shadow-sm shadow-emerald-100/50 transition hover:-translate-y-1 hover:bg-white"
              >
                <h3 className="text-xl font-semibold text-emerald-800">
                  {item.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-emerald-800/80">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6 rounded-3xl border border-emerald-200/60 bg-white/80 p-8 shadow-lg shadow-emerald-200/40">
            <h2 className="text-3xl font-semibold text-emerald-900">
              কখন এবং কিভাবে বলবেন?
            </h2>
            <p className="text-base leading-relaxed text-emerald-800/90">
              সালাম কেবল আনুষ্ঠানিকতা নয়—এটি একজন মুসলিমের পরিচয়। বিভিন্ন
              পরিস্থিতিতে এটি প্রয়োগের কয়েকটি অনুপ্রেরণা:
            </p>
            <ul className="space-y-4">
              {[
                {
                  title: 'সাক্ষাতে',
                  detail:
                    'বন্ধু, পরিবার বা নতুন কারও সাথে দেখা হলে সালাম দিয়ে শুরু করুন। এটি সংলাপের সুর নরম করে।',
                },
                {
                  title: 'বিদায়ের সময়',
                  detail:
                    'আলাপ বা মিটিং শেষে সালাম জানিয়ে বিদায় নিলে দোয়া সঙ্গী হয়।',
                },
                {
                  title: 'অনলাইন যোগাযোগে',
                  detail:
                    'ইমেইল, বার্তা বা ভিডিও কলে “আসসালামু আলাইকুম” দিয়ে শুরু করুন। প্রযুক্তিতেও হৃদ্যতা প্রকাশ করুন।',
                },
              ].map((item) => (
                <li key={item.title} className="rounded-2xl bg-emerald-50/70 p-4">
                  <h3 className="text-lg font-semibold text-emerald-800">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-emerald-900/80">
                    {item.detail}
                  </p>
                </li>
              ))}
            </ul>

            <div className="rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 p-6 text-white">
              <h3 className="text-lg font-semibold">প্রিয় সুন্নাহ</h3>
              <p className="mt-2 text-sm leading-relaxed text-emerald-50/90">
                রাসূল ﷺ বলেছেন, “তোমরা সালাম ছড়িয়ে দাও, খাবার বিতরণ করো, আত্মীয়তার
                সম্পর্ক রক্ষা করো এবং যখন মানুষ ঘুমিয়ে থাকে তখন রাতে নামাজ পড়ো।
                তাহলেই জান্নাতে শান্তিতে প্রবেশ করবে।” (তিরমিযী)
              </p>
            </div>
          </div>

          <PracticePronunciation />
        </section>

        <section className="rounded-3xl border border-emerald-200/70 bg-white/80 p-8 shadow-lg shadow-emerald-200/40">
          <h2 className="text-3xl font-semibold text-emerald-900">
            দ্রুত গাইড: সালামের প্রতিউত্তর
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {[
              {
                greeting: 'আসসালামু আলাইকুম',
                response: 'ওয়া আলাইকুমুস সালাম',
                note: 'মৌলিক প্রতিউত্তর—অপর পক্ষের জন্যও শান্তি কামনা।',
              },
              {
                greeting: 'আসসালামু আলাইকুম ওয়া রহমাতুল্লাহ',
                response: 'ওয়া আলাইকুমুস সালাম ওয়া রহমাতুল্লাহ',
                note: 'রহমত বা রহমতুল্লাহ যুক্ত হলে একই শব্দ যুক্ত করে উত্তর দেবেন।',
              },
              {
                greeting: 'আসসালামু আলাইকুম ওয়া রহমাতুল্লাহি ওয়া বারাকাতুহু',
                response:
                  'ওয়া আলাইকুমুস সালাম ওয়া রহমাতুল্লাহি ওয়া বারাকাতুহু',
                note: 'সবচেয়ে পূর্ণাঙ্গ সালাম—অধিকতর নেকীর প্রত্যাশা।',
              },
              {
                greeting: 'একাধিক ব্যক্তি সালাম দিলে',
                response: 'ওয়া আলাইকুমুস সালাম ওয়া রহমাতুল্লাহি ওয়া বারাকাতুহু',
                note: 'সকলকে একসাথে উদ্দেশ্য করে উত্তর করুন, নীরব কাউকে বাদ দেবেন না।',
              },
            ].map((item) => (
              <div
                key={item.greeting}
                className="rounded-2xl border border-emerald-100 bg-emerald-50/70 p-5"
              >
                <p className="text-sm font-semibold uppercase tracking-wide text-emerald-500">
                  সালাম
                </p>
                <p className="mt-1 text-lg font-semibold text-emerald-900">
                  {item.greeting}
                </p>
                <p className="mt-3 text-sm font-semibold uppercase tracking-wide text-teal-500">
                  উত্তর
                </p>
                <p className="mt-1 text-base font-medium text-emerald-900">
                  {item.response}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-emerald-800/80">
                  {item.note}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-emerald-200/60 bg-white/70">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-6 text-sm text-emerald-800/80 sm:flex-row sm:px-10 lg:px-0">
          <p>শান্তির অভিবাদনটি প্রতিদিন অন্তত একজনকে জানান।</p>
          <p className="font-medium text-emerald-700">সালাম ছড়াক, ভালোবাসা বাড়ুক।</p>
        </div>
      </footer>
    </div>
  );
}
