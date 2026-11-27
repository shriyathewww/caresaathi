
"use client";

type NavigationProps = {
  showDropdown?: boolean;
};

export default function Navigation({
  showDropdown = false,
}: NavigationProps) {
  function handleNavigation(
    event: React.ChangeEvent<HTMLSelectElement>
  ) {
    const destination = event.target.value;

    if (destination) {
      window.location.href = destination;
    }
  }

  return (
    <nav className="bg-white px-6 sm:px-8 py-5 shadow-sm flex items-center justify-between">
      <a
        href="/"
        className="text-2xl font-bold text-[#267B67]"
      >
        CareSaathi
      </a>

      <div className="flex items-center gap-3">
        <a
          href="/"
          aria-label="Home"
          title="Home"
          className="flex items-center justify-center bg-[#267B67] text-white w-11 h-11 rounded-xl text-xl hover:bg-[#1D6253] transition"
        >
          ⌂
        </a>

        {showDropdown && (
          <select
            defaultValue=""
            onChange={handleNavigation}
            aria-label="Navigate to another page"
            className="border border-[#DCE7E1] bg-[#F4F8F6] text-[#24463D] rounded-xl px-4 py-3 text-sm font-medium outline-none focus:ring-2 focus:ring-[#267B67]"
          >
            <option value="" disabled>
              Go to a page...
            </option>
            <option value="/health">Health Dashboard</option>
            <option value="/medicines">Medicines</option>
            <option value="/symptoms">Symptom Journal</option>
            <option value="/caregiver">Caregiver Dashboard</option>
          </select>
        )}
      </div>
    </nav>
  );
}
