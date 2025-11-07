import React from "react";

const HeroSection = () => {
  return (
    <div className="relative isolate overflow-hidden bg-gray-900 py-24 sm:py-32">
      {/* Background Image */}
      <img
        src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=2830&h=1500&q=80"
        alt="Career opportunities background"
        className="absolute inset-0 -z-10 h-full w-full object-cover object-right md:object-center"
      />

      {/* Decorative Gradient Shapes */}
      <div
        aria-hidden="true"
        className="hidden sm:absolute sm:-top-10 sm:right-1/2 sm:-z-10 sm:mr-10 sm:block sm:transform-gpu sm:blur-3xl"
      >
        <div
          style={{
            clipPath:
              "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
          }}
          className="w-[68.5rem] aspect-[1097/845] bg-gradient-to-tr from-[#ff4694] to-[#776fff] opacity-20"
        />
      </div>

      <div
        aria-hidden="true"
        className="absolute -top-52 left-1/2 -z-10 -translate-x-1/2 transform-gpu blur-3xl sm:-top-[28rem] sm:ml-16 sm:translate-x-0"
      >
        <div
          style={{
            clipPath:
              "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
          }}
          className="w-[68.5rem] aspect-[1097/845] bg-gradient-to-tr from-[#ff4694] to-[#776fff] opacity-20"
        />
      </div>

      {/* Content Section */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:mx-0">
          <h2 className="text-5xl font-semibold tracking-tight text-white sm:text-7xl">
            Join <span className="text-indigo-400">Career Bridge</span>
          </h2>
          <p className="mt-8 text-lg font-medium text-gray-300 sm:text-xl leading-8">
            Empower your future with Career Bridge — where passion meets
            opportunity. Connect with top companies, explore internships, and
            take your career to the next level with expert guidance and global
            exposure.
          </p>
        </div>

        {/* Links Section */}
        <div className="mx-auto mt-10 max-w-2xl lg:mx-0 lg:max-w-none">
          <div className="grid grid-cols-1 gap-x-8 gap-y-6 text-base font-semibold text-white sm:grid-cols-2 md:flex lg:gap-x-10">
            <a href="#">Open Positions <span aria-hidden="true">→</span></a>
            <a href="#">Internship Program <span aria-hidden="true">→</span></a>
            <a href="#">Our Values <span aria-hidden="true">→</span></a>
            <a href="#">Meet Our Team <span aria-hidden="true">→</span></a>
          </div>

          {/* Stats Section */}
          <dl className="mt-16 grid grid-cols-1 gap-8 sm:mt-20 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex flex-col-reverse gap-1">
              <dt className="text-base text-gray-300">Global Offices</dt>
              <dd className="text-4xl font-semibold tracking-tight text-white">
                12
              </dd>
            </div>
            <div className="flex flex-col-reverse gap-1">
              <dt className="text-base text-gray-300">Team Members</dt>
              <dd className="text-4xl font-semibold tracking-tight text-white">
                300+
              </dd>
            </div>
            <div className="flex flex-col-reverse gap-1">
              <dt className="text-base text-gray-300">Weekly Hours</dt>
              <dd className="text-4xl font-semibold tracking-tight text-white">
                40
              </dd>
            </div>
            <div className="flex flex-col-reverse gap-1">
              <dt className="text-base text-gray-300">Paid Time Off</dt>
              <dd className="text-4xl font-semibold tracking-tight text-white">
                Unlimited
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
