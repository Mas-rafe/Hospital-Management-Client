import { Link } from "react-router-dom";
import {
  FaHeartPulse,
  FaHospital,
  FaStethoscope,
  FaBrain,
  FaBone,
  FaEye,
  FaLungs,
  FaTooth,
  FaArrowRight,
  FaNotesMedical,
} from "react-icons/fa6";

const getSpecialtyConfig = (name = "") => {
  const lower = name.toLowerCase();
  if (lower.includes("cardio") || lower.includes("heart")) {
    return {
      icon: <FaHeartPulse />,
      colorClass:
        "bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400 border-rose-200/60 dark:border-rose-800/60",
      accentBorder:
        "group-hover:border-rose-300 dark:group-hover:border-rose-800/80",
      badgeText: "Cardiovascular Unit",
    };
  }
  if (lower.includes("neuro") || lower.includes("brain")) {
    return {
      icon: <FaBrain />,
      colorClass:
        "bg-purple-50 text-purple-600 dark:bg-purple-950/60 dark:text-purple-400 border-purple-200/60 dark:border-purple-800/60",
      accentBorder:
        "group-hover:border-purple-300 dark:group-hover:border-purple-800/80",
      badgeText: "Neurological Unit",
    };
  }
  if (lower.includes("ortho") || lower.includes("bone")) {
    return {
      icon: <FaBone />,
      colorClass:
        "bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400 border-amber-200/60 dark:border-amber-800/60",
      accentBorder:
        "group-hover:border-amber-300 dark:group-hover:border-amber-800/80",
      badgeText: "Orthopedic Unit",
    };
  }
  if (lower.includes("eye") || lower.includes("ophthalm")) {
    return {
      icon: <FaEye />,
      colorClass:
        "bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400 border-blue-200/60 dark:border-blue-800/60",
      accentBorder:
        "group-hover:border-blue-300 dark:group-hover:border-blue-800/80",
      badgeText: "Ophthalmology Unit",
    };
  }
  if (lower.includes("dental") || lower.includes("tooth")) {
    return {
      icon: <FaTooth />,
      colorClass:
        "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400 border-emerald-200/60 dark:border-emerald-800/60",
      accentBorder:
        "group-hover:border-emerald-300 dark:group-hover:border-emerald-800/80",
      badgeText: "Dental Care Unit",
    };
  }
  if (
    lower.includes("pulmon") ||
    lower.includes("chest") ||
    lower.includes("lung")
  ) {
    return {
      icon: <FaLungs />,
      colorClass:
        "bg-cyan-50 text-cyan-600 dark:bg-cyan-950/60 dark:text-cyan-400 border-cyan-200/60 dark:border-cyan-800/60",
      accentBorder:
        "group-hover:border-cyan-300 dark:group-hover:border-cyan-800/80",
      badgeText: "Pulmonary Unit",
    };
  }
  if (lower.includes("general") || lower.includes("medicine")) {
    return {
      icon: <FaStethoscope />,
      colorClass:
        "bg-teal-50 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300 border-teal-200/60 dark:border-teal-800/60",
      accentBorder:
        "group-hover:border-teal-300 dark:group-hover:border-teal-700/80",
      badgeText: "Internal Medicine",
    };
  }
  return {
    icon: <FaHospital />,
    colorClass:
      "bg-teal-50 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300 border-teal-200/60 dark:border-teal-800/60",
    accentBorder:
      "group-hover:border-teal-300 dark:group-hover:border-teal-700/80",
    badgeText: "Clinical Specialty",
  };
};

const DepartmentCard = ({ department }) => {
  if (!department) return null;

  const { icon, colorClass, accentBorder, badgeText } = getSpecialtyConfig(
    department.name
  );

  return (
    <Link
      to={`/doctors?department=${encodeURIComponent(department.name || "")}`}
      className={`group relative flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-7 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-900/80 dark:hover:shadow-teal-950/30 ${accentBorder}`}
    >
      <div>
        {/* Top Header: Badge + Category Chip */}
        <div className="flex items-center justify-between gap-3 mb-5">
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-2xl border text-xl shadow-xs transition-transform duration-300 group-hover:scale-105 ${colorClass}`}
          >
            {icon}
          </div>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-slate-50 text-slate-600 border border-slate-200/80 dark:bg-slate-850 dark:text-slate-300 dark:border-slate-800">
            <FaNotesMedical className="text-[10px] text-teal-600 dark:text-teal-400" />
            <span>{badgeText}</span>
          </span>
        </div>

        {/* Department Name */}
        <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-slate-100 tracking-tight transition-colors group-hover:text-teal-700 dark:group-hover:text-teal-400">
          {department.name}
        </h3>

        {/* Description */}
        <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300 line-clamp-3">
          {department.description ||
            "Specialized consultations, diagnostic assessments, and dedicated clinical patient care."}
        </p>
      </div>

      {/* Action Footer */}
      <div className="mt-6 flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800/80">
        <span className="text-xs font-bold text-teal-700 dark:text-teal-400 group-hover:text-teal-800 dark:group-hover:text-teal-300 transition-colors">
          View Department Specialists
        </span>
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-50 text-slate-600 border border-slate-200/80 text-xs transition-all duration-300 group-hover:translate-x-1 group-hover:bg-teal-700 group-hover:text-white group-hover:border-teal-700 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700 dark:group-hover:bg-teal-600">
          <FaArrowRight />
        </div>
      </div>
    </Link>
  );
};

export default DepartmentCard;
