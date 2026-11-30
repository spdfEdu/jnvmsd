import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import CommunityNews from "../components/alumni/CommunityNews";
// import BackgroundVideo from "../components/layout/BackgroundVideo";
import BatchCard from "@/components/BatchCard";

/** Render the home view. */
const Home = () => {
  const [showAllBatches, setShowAllBatches] = useState(false);

  const batches = Array.from({ length: 17 }, (_, index) => ({
    id: index + 1,
    year: `${2003 + index}-${2004 + index}`,
    batch: `Batch ${index + 1}`,
  }));

  const visibleBatches = showAllBatches ? batches : batches.slice(0, 3);

  return (
    <div className="w-full min-h-screen relative">
      {/* <BackgroundVideo /> */}

      <div className="">
        <Dialog>
          <form>
            <DialogTrigger
              render={
                <Button
                  className="text-gray-700 fixed bottom-5 right-5 rounded-full h-20 w-20 border-b-rose-700 border-t-blue-700 border-r-amber-400 border-l-lime-600 border-8 z-100"
                  variant="outline"
                >
                  News
                </Button>
              }
            />
            <DialogContent className="sm:max-w-sm">
              <DialogHeader></DialogHeader>

              <CommunityNews />

              <DialogFooter>
                <DialogClose />
              </DialogFooter>
            </DialogContent>
          </form>
        </Dialog>
      </div>

      <section className="home">
        <div
          className="w-full bg-center bg-no-repeat bg-cover border border-amber-100/60 h-[75vh] rounded-3xl relative"
          style={{
            backgroundImage: `url(${import.meta.env.BASE_URL}images/schoolimg.png)`,
          }}
        >
          <div className="absolute flex flex-col left-5 bottom-5">
            <img
              src={`${import.meta.env.BASE_URL}images/circulerlogo.png`}
              alt=""
              className="lg:w-[10vw] w-[30vw]"
            />
            <span className="anton text-[clamp(20px,10vw,50px)]">
              Welcome Home,
            </span>
            <span className="anton text-[clamp(20px,10vw,50px)] text-[#082057]  backdrop-blur-sm">
              Navodayans
            </span>
            <span className="firjar text-[clamp(15px,7vw,25px)] text-[#082057]  backdrop-blur-sm">
              Come here to Learn, Go out to Serve
            </span>
          </div>
          <img
            src={`${import.meta.env.BASE_URL}images/houseflag.png`}
            alt=""
            className="absolute top-5 right-5 w-[400px]"
          />
        </div>

        {/* 2nd section */}
        <div className="max-w-7xl mx-auto  py-16 text-white">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <h2 className="firjar text-3xl sm:text-4xl font-bold tracking-tight">
                "Once a Navodayan, always a Navodayan."
              </h2>

              <div className="space-y-4 text-gray-300 text-base sm:text-lg leading-relaxed">
                <p>Same classrooms, same dormitories, same dreams.</p>
                <p>
                  Wherever life has taken us, the bond we formed at JNV stays
                  with us.
                </p>
                <p>This is the place to find each other again.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 p-6 rounded-xl bg-amber-100/10 border border-white/15 mt-8">
                <div className="flex items-start gap-4">
                  <svg
                    className="w-8 h-8 text-gray-300 shrink-0 mt-1"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.75"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                  <div>
                    <div className="text-2xl font-bold">17</div>
                    <p className="text-xs text-gray-400 mt-1 leading-snug">
                      Batches passed till now
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <svg
                    className="w-8 h-8 text-gray-300 shrink-0 mt-1"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.75"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                    />
                  </svg>
                  <div>
                    <div className="text-2xl font-bold">650</div>
                    <p className="text-xs text-gray-400 mt-1 leading-snug">
                      Navodaya Vidyalayas across India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <svg
                    className="w-8 h-8 text-gray-300 shrink-0 mt-1"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.75"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M12 8c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm0-5C6.48 3 2 7.48 2 13s4.48 10 10 10 10-4.48 10-10S17.52 3 12 3zm0 11a1 1 0 110-2 1 1 0 010 2z"
                    />
                  </svg>
                  <div>
                    <div className="text-2xl font-bold">850</div>
                    <p className="text-xs text-gray-400 mt-1 leading-snug">
                      Alumnis from our Navodaya
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden border border-white/15 aspect-[4/3] flex items-center justify-center">
                <img
                  src={`${import.meta.env.BASE_URL}images/schoolfrontimg.jpg`}
                  alt="JNV Campus"
                  className="absolute inset-0 w-full h-full object-cover opacity-40"
                />
                <div className="relative z-10 text-center">
                  <span className="block text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-gray-200">
                    SINCE
                  </span>
                  <span className="block text-4xl sm:text-5xl font-extrabold mt-2 tracking-wide">
                    2003
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/*--------------- batches---------- */}

        <center className="anton font-bold text-[clamp(20px,10vw,50px)]">
          ALL BATCHES
        </center>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence initial={false}>
            {visibleBatches.map((item) => (
              <motion.div
                className="w-full"
                key={item.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
              >
                <BatchCard year={item.year} batch={item.batch} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="flex flex-col items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setShowAllBatches((prev) => !prev)}
            aria-expanded={showAllBatches}
            aria-label={showAllBatches ? "Collapse batches" : "Show all batches"}
            className="group flex items-center justify-center w-12 h-12 rounded-full border border-amber-100/40 bg-amber-100/10 text-amber-100 hover:bg-amber-100/20 hover:border-amber-100/80 transition"
          >
            <ChevronDown
              size={24}
              className={`transition-transform duration-300 ${
                showAllBatches ? "rotate-180" : "rotate-0"
              }`}
            />
          </button>
          <span className="text-xs tracking-widest uppercase text-gray-300">
            {showAllBatches ? "Show less" : `Show all ${batches.length} batches`}
          </span>
        </div>

        {/* ----------------latest events------------------ */}
        <div className="flex flex-col gap-6">
          <center className="anton font-bold text-[clamp(20px,10vw,50px)] uppercase">
            latest event
          </center>

          <center className="w-full h-full">
            <img
              src={`${import.meta.env.BASE_URL}images/Alapan.jpg`}
              alt=""
              className=""
            />
          </center>
          <center className="text-[clamp(15px,7vw,30px)] font-bold">
            JNV MURSHIDABAD ALUMNI MEET 2026
          </center>
        </div>
      </section>
    </div>
  );
};

export default Home;
