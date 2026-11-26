import { Link } from "react-router-dom";
import {
  FaUserDoctor,
  FaCalendarCheck,
  FaClock,
  FaLock,
  FaMoneyBillWave,
  FaHospital,
  FaCheck,
} from "react-icons/fa6";

const DoctorCard = ({ doctor, user }) => {
  if (!doctor) return null;

  const renderBookingButton = () => {
    if (!user) {
      return (
        <Link
          to="/login"
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 py-3 text-xs font-black text-white shadow-sm transition hover:bg-teal-800 focus:outline-none focus:ring-2 focus:ring-teal-500/40"
        >
          <FaLock className="text-xs" />
          <span>Login to Book</span>
        </Link>
      );
    }

    if (user.role === "patient") {
      return (
        <Link
          to={`/dashboard/patient/book-appointment?doctorId=${doctor._id}`}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-700 to-teal-800 hover:from-teal-800 hover:to-teal-900 px-4 py-3 text-xs font-black text-white shadow-sm hover:shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-teal-500/40"
        >
          <FaCalendarCheck className="text-xs" />
          <span>Book Appointment</span>
        </Link>
      );
    }

    return (
      <button
        disabled
        className="mt-4 flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-slate-100 px-4 py-3 text-xs font-bold text-slate-400 dark:bg-slate-800 dark:text-slate-500"
      >
        <FaLock className="text-xs" />
        <span>Patient Booking Only</span>
      </button>
    );
  };

  const hasFee =
    doctor.fee !== undefined && doctor.fee !== null && Number(doctor.fee) > 0;
  const hasAvailableDays =
    Array.isArray(doctor.availableDays) && doctor.availableDays.length > 0;
  const hasTime =
    doctor.availableTime && doctor.availableTime.trim() !== "";

  return (
    <div className="group flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-teal-300 hover:shadow-xl hover:shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-900/85 dark:hover:border-teal-700/80 dark:hover:shadow-teal-950/30">
      <div>
        {/* Physician Portrait Area */}
        {doctor.image && doctor.image.trim() !== "" ? (
          <div className="relative h-44 sm:h-48 w-full rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 mb-4 group/img">
            <img
              src={doctor.image}
              alt={doctor.name}
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover/img:scale-105"
              onError={(e) => {
                e.currentTarget.style.display = "none";
                if (e.currentTarget.nextSibling) {
                  e.currentTarget.nextSibling.style.display = "flex";
                }
              }}
            />
            {/* Fallback if real image URL fails to load */}
            <div
              style={{ display: "none" }}
              className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-teal-50 via-cyan-50/50 to-slate-100 dark:from-slate-850 dark:via-teal-950/40 dark:to-slate-800 p-4"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white dark:bg-slate-900 shadow-md border-2 border-teal-500/20 text-teal-700 dark:text-teal-300 text-2xl mb-2">
                <FaUserDoctor />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300">
                Certified Specialist
              </span>
            </div>
          </div>
        ) : (
          /* Dignified Clinical Medical Avatar for registered doctors without portraits */
          <div className="relative h-40 sm:h-44 w-full rounded-2xl overflow-hidden bg-gradient-to-br from-teal-50 via-cyan-50/40 to-slate-100 dark:from-slate-850 dark:via-teal-950/40 dark:to-slate-800 border border-slate-100 dark:border-slate-800/80 mb-4 flex flex-col items-center justify-center p-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white dark:bg-slate-900 shadow-md border-2 border-teal-500/25 text-teal-700 dark:text-teal-300 text-2xl">
              <FaUserDoctor />
            </div>

            <div className="mt-2.5 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-teal-100/90 text-teal-800 dark:bg-teal-950/90 dark:text-teal-200 border border-teal-300/40 dark:border-teal-700/60 shadow-xs">
              <FaCheck className="text-[9px] text-teal-600 dark:text-teal-400" />
              <span>Certified Specialist</span>
            </div>
          </div>
        )}

        {/* Physician Identity */}
        <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-slate-100 tracking-tight line-clamp-1 leading-snug group-hover:text-teal-700 dark:group-hover:text-teal-400 transition-colors">
          {doctor.name}
        </h3>

        <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
          {doctor.department && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-teal-50 text-teal-800 border border-teal-200/60 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-800/60">
              <FaHospital className="text-[10px] text-teal-600 dark:text-teal-400" />
              <span>{doctor.department}</span>
            </span>
          )}
          {doctor.specialization && (
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 truncate">
              {doctor.specialization}
            </span>
          )}
        </div>

        {/* Structured Clinical Details */}
        <div className="mt-4 p-3 rounded-2xl bg-slate-50/90 dark:bg-slate-850/60 border border-slate-100 dark:border-slate-800 space-y-2 text-xs">
          <div className="flex items-center justify-between text-slate-700 dark:text-slate-300">
            <span className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
              <FaMoneyBillWave className="text-teal-600 dark:text-teal-400 text-xs" />
              <span>Consultation Fee:</span>
            </span>
            {hasFee ? (
              <span className="font-black text-slate-900 dark:text-slate-100">
                ৳{doctor.fee}
              </span>
            ) : (
              <span className="italic font-medium text-slate-500">Upon Booking</span>
            )}
          </div>

          {hasAvailableDays && (
            <div className="flex items-start justify-between gap-2 text-slate-700 dark:text-slate-300">
              <span className="flex items-center gap-1.5 shrink-0 text-slate-500 dark:text-slate-400">
                <FaCalendarCheck className="text-teal-600 dark:text-teal-400 text-xs" />
                <span>Days:</span>
              </span>
              <span className="font-semibold text-right text-slate-800 dark:text-slate-200 line-clamp-1">
                {doctor.availableDays.join(", ")}
              </span>
            </div>
          )}

          {hasTime && (
            <div className="flex items-center justify-between text-slate-700 dark:text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                <FaClock className="text-teal-600 dark:text-teal-400 text-xs" />
                <span>Hours:</span>
              </span>
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                {doctor.availableTime}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Booking CTA Button */}
      {renderBookingButton()}
    </div>
  );
};

export default DoctorCard;
