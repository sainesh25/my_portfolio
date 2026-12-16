import Image from "next/image";
import React from "react";
import { Timeline } from "@/components/ui/timeline";

const cardClass = "rounded-lg h-20 md:h-full lg:h-64 w-full p-4 bg-neutral-900 shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]";
const cardClassFlex = "rounded-lg min-h-20 w-full p-4 flex flex-col bg-neutral-900 shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]";

export function Experience() {
  const data = [
    {
      title: "2026",
      content: (
        <div>
          <p className="text-[#cacaca] text-xs md:text-sm font-normal mb-8">
            Frontend Developer at Kenmark ITAN Solutions - Building and maintaining enterprise and consumer web platforms including Xander Investment Management, SellMyDevice (storefront & admin dashboard), and New Horizon.
          </p>
          <div className="grid grid-cols-2 gap-4 items-start">
            <div className={cardClassFlex}>
              <div className="flex-shrink-0">
                <h3 className="text-[#cacaca] text-sm">
                  Xander Investment Management
                </h3>
                <p className="text-[#cacaca] text-xs">Real assets private equity website (xanderfunds.com)</p>
              </div>
              <div className="md:block hidden mt-2 w-full h-36 lg:h-44 flex-shrink-0 relative rounded-md overflow-hidden bg-neutral-800/50">
                <Image src="/xanderfunds.jpg" className="object-cover object-top" fill sizes="(max-width: 768px) 100vw, 50vw" unoptimized alt="Xander Investment Management" />
              </div>
            </div>
            <div className={cardClassFlex}>
              <div className="flex-shrink-0">
                <h3 className="text-[#cacaca] text-sm">
                  SellMyDevice
                </h3>
                <p className="text-[#cacaca] text-xs">Device buyback & resale platform (sellmydevice.in)</p>
              </div>
              <div className="md:block hidden mt-2 w-full h-36 lg:h-44 flex-shrink-0 relative rounded-md overflow-hidden bg-neutral-800/50">
                <Image src="/sellmydevice.png" className="object-cover object-top" fill sizes="(max-width: 768px) 100vw, 50vw" unoptimized alt="SellMyDevice" />
              </div>
            </div>
            <div className={cardClassFlex}>
              <div className="flex-shrink-0">
                <h3 className="text-[#cacaca] text-sm">
                  SellMyDevice Admin Dashboard
                </h3>
                <p className="text-[#cacaca] text-xs">Admin portal for brands, models, pricing & order management</p>
              </div>
              <div className="md:block hidden mt-2 w-full h-36 lg:h-44 flex-shrink-0 relative rounded-md overflow-hidden bg-neutral-800/50">
                <Image src="/sellmydevice-admin.png" className="object-cover object-top" fill sizes="(max-width: 768px) 100vw, 50vw" unoptimized alt="SellMyDevice Admin Dashboard" />
              </div>
            </div>
            <div className={cardClassFlex}>
              <div className="flex-shrink-0">
                <h3 className="text-[#cacaca] text-sm">
                  New Horizon
                </h3>
                <p className="text-[#cacaca] text-xs">Child Development Centre Clinical ERP, patient enrollment & scheduler</p>
              </div>
              <div className="md:block hidden mt-2 w-full h-36 lg:h-44 flex-shrink-0 relative rounded-md overflow-hidden bg-neutral-800/50">
                <Image src="/newhorizon.png" className="object-cover object-top" fill sizes="(max-width: 768px) 100vw, 50vw" unoptimized alt="New Horizon" />
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "2025",
      content: (
        <div>
          <p className="text-[#cacaca] text-xs md:text-sm font-normal mb-8">
            Frontend Developer at Kenmark ITAN Solutions - Delivered enterprise and portal projects including Laqshya Media Group website, JobDaddy maritime recruitment platform, Vikram Petrol dashboard, and NASU airport lighting system.
          </p>
          <div className="grid grid-cols-2 gap-4 items-start">
            <div className={cardClassFlex}>
              <div className="flex-shrink-0">
                <h3 className="text-[#cacaca] text-sm">
                  Laqshya Media Group
                </h3>
                <p className="text-[#cacaca] text-xs">Website for brand experiences & media group (laqshyagroup.com)</p>
              </div>
              <div className="md:block hidden mt-2 w-full h-36 lg:h-44 flex-shrink-0 relative rounded-md overflow-hidden bg-neutral-800/50">
                <Image src="/laqshya.png" className="object-cover object-top" fill sizes="(max-width: 768px) 100vw, 50vw" unoptimized alt="Laqshya Media Group" />
              </div>
            </div>
            <div className={cardClassFlex}>
              <div className="flex-shrink-0">
                <h3 className="text-[#cacaca] text-sm">
                  JobDaddy by Marex
                </h3>
                <p className="text-[#cacaca] text-xs">Maritime recruitment portal + Academies, Jobseeker/Employer dashboards, Super Admin</p>
              </div>
              <div className="md:block hidden mt-2 w-full h-36 lg:h-44 flex-shrink-0 relative rounded-md overflow-hidden bg-neutral-800/50">
                <Image src="/jobdaddy.png" className="object-cover object-top" fill sizes="(max-width: 768px) 100vw, 50vw" unoptimized alt="JobDaddy by Marex" />
              </div>
            </div>
            <div className={cardClassFlex}>
              <div className="flex-shrink-0">
                <h3 className="text-[#cacaca] text-sm">Vikram Petrol Dashboard</h3>
                <p className="text-[#cacaca] text-xs">Cash flow, sales & purchase invoices, daily rates, meter reading</p>
              </div>
              <div className="md:block hidden mt-2 w-full h-36 lg:h-44 flex-shrink-0 relative rounded-md overflow-hidden bg-neutral-800/50">
                <Image src="/vpp.png" className="object-cover object-top" fill sizes="(max-width: 768px) 100vw, 50vw" unoptimized alt="Vikram Petrol Dashboard" />
              </div>
            </div>
            <div className={cardClassFlex}>
              <div className="flex-shrink-0">
                <h3 className="text-[#cacaca] text-sm">NASU System</h3>
                <p className="text-[#cacaca] text-xs">Airport lighting management system for airports</p>
              </div>
              <div className="md:block hidden mt-2 w-full h-36 lg:h-44 flex-shrink-0 relative rounded-md overflow-hidden bg-neutral-800/50">
                <Image src="/nasu.png" className="object-contain object-top" fill sizes="(max-width: 768px) 100vw, 50vw" unoptimized alt="NASU System" />
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "2024",
      content: (
        <div>
          <p className="text-[#cacaca] text-xs md:text-sm font-normal mb-8">
            Frontend Developer at Kenmark ITAN Solutions - Working on diverse projects including Games Booking Engine, Music Distribution Platform, and E-commerce solutions
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-lg h-20 md:h-full lg:h-64 w-full p-4 bg-neutral-900 shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]">
              <div className="">
                <h3 className="text-[#cacaca] text-sm">Smaaash Games Booking</h3>
                <p className="text-[#cacaca] text-xs">Enhanced UX with Framer Motion, 25% faster load time</p>
              </div>
              <div className="h-full">
                <Image src={'/bookingengine.png'} className="md:block hidden h-[80%] mt-2 w-full object-contain rounded-md object-top" width={0} height={0} unoptimized alt="Sainesh's projects" />
              </div>
            </div>

            <div className="rounded-lg h-20 md:h-52 lg:h-64 w-full p-4 bg-neutral-900 shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]">
              <div className="">
                <h3 className="text-[#cacaca] text-sm">MELO Music Platform</h3>
                <p className="text-[#cacaca] text-xs">Led team of 3, 30% faster page loads</p>
              </div>
              <Image src={'/melo.png'} className="md:block hidden h-[80%] mt-2 w-full object-cover rounded-md object-top" width={0} height={0} unoptimized alt="Sainesh's projects" />

            </div>

            <div className="rounded-lg h-20 md:h-full lg:h-64 w-full p-4 bg-neutral-900 shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]">
              <div className="">
                <h3 className="text-[#cacaca] text-sm">Omarun Pharma</h3>
                <p className="text-[#cacaca] text-xs">E-commerce with ShadCN, 20% faster development</p>
              </div>
              <Image src={'/omarun.png'} className="md:block hidden mt-2 w-full object-cover rounded-md object-top" width={0} height={0} unoptimized alt="Sainesh's projects" />

            </div>

            <div className="rounded-lg h-20 md:h-full lg:h-64 w-full p-4 bg-neutral-900 shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]">
              <div className="">
                <h3 className="text-[#cacaca] text-sm">Kenmark Website</h3>
                <p className="text-[#cacaca] text-xs">40% increase in user engagement</p>
              </div>
              <Image src={'/kenmark.png'} className="md:block hidden mt-2 w-full object-cover rounded-md object-top" width={0} height={0} unoptimized alt="Sainesh's projects" />

            </div>
          </div>
        </div>
      ),
    },
    {
      title: "2023",
      content: (
        <div>
          <p className="text-[#cacaca] text-xs md:text-sm font-normal mb-8">
            Completed Web Development program at Excel Technical Institute with focus on modern technologies
          </p>
          <p className="text-[#cacaca] text-xs md:text-sm font-normal mb-8">
            Developed personal projects including School Management System and Weather Application
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-lg h-20 md:h-full lg:h-60 w-full p-4 bg-neutral-900 shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]">
              <h3 className="text-[#cacaca] text-sm">School Management System</h3>
              <p className="text-[#cacaca] text-xs">Full CRUD operations with MERN stack</p>

            </div>
            <div className="rounded-lg h-20 md:h-full lg:h-60 w-full p-4 bg-neutral-900 shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]">
              <h3 className="text-[#cacaca] text-sm">Weather Application</h3>
              <p className="text-[#cacaca] text-xs">Real-time updates using React.js</p>
              <Image src={'/weatherapp.png'} className="md:block hidden h-[80%] mt-2 w-full object-cover rounded-md object-top" width={0} height={0} unoptimized alt="Sainesh's projects" />

            </div>
            <div className="rounded-lg h-20 md:h-full lg:h-60 w-full p-4 bg-neutral-900 shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]">
              <h3 className="text-[#cacaca] text-sm">WordPress Development</h3>
              <p className="text-[#cacaca] text-xs">Freelance projects for Inteledyne and Dr. Cindy</p>
              <Image src={'/wordpress.webp'} className="md:block hidden h-[80%] mt-2 w-full object-cover rounded-md object-top" width={0} height={0} unoptimized alt="Sainesh's projects" />

            </div>
            <div className="rounded-lg h-20 md:h-full lg:h-60 w-full p-4 bg-neutral-900 shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]">
              <h3 className="text-[#cacaca] text-sm">Technical Skills</h3>
              <p className="text-[#cacaca] text-xs">React, Next.js, Node.js, MongoDB, Git</p>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Education",
      content: (
        <div>
          <p className="text-[#cacaca] text-xs md:text-sm font-normal mb-4">
            Educational Background and Achievements
          </p>
          <div className="mb-8">
            <div className="flex gap-2 items-center text-[#cacaca] text-xs md:text-sm">
              ✅ B.Sc. IT from Mumbai University - CGPA 9.13
            </div>
            <div className="flex gap-2 items-center text-[#cacaca] text-xs md:text-sm">
              ✅ HSC - 82.17% from Kirti M Doongursee College
            </div>
            <div className="flex gap-2 items-center text-[#cacaca] text-xs md:text-sm">
              ✅ SSC - 78% from Sacred Heart High School
            </div>
            <div className="flex gap-2 items-center text-[#cacaca] text-xs md:text-sm">
              ✅ Web Development Certification from Excel Technical Institute
            </div>
          </div>
        </div>
      ),
    },
  ];

  return (
    (<div className="w-full">
      <Timeline data={data} />
    </div>)
  );
}
