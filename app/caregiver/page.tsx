
"use client";

import { useEffect, useState } from "react";
import Navigation from "../components/Navigation";

type Medicine = {
  id: number;
  name: string;
  dosage: string;
  time: string;
  instructions: string;
  taken: boolean;
};

type Reading = {
  date: string;
  bloodPressure: string;
  heartRate: number;
  glucose: number;
};
type Symptom = {
  id: number;
  description: string;
  severity: "Mild" | "Moderate" | "Severe";
  date: string;
};

export default function CaregiverPage() {
  const [alertAcknowledged, setAlertAcknowledged] = useState(false);
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [readings, setReadings] = useState<Reading[]>([]);
  const [symptoms, setSymptoms] = useState<Symptom[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [emergencyContact, setEmergencyContact] = useState("");
const [contactInput, setContactInput] = useState("");

  // Load saved medicines and health readings
  useEffect(() => {
    function loadDashboardData() {
      const savedMedicines = localStorage.getItem("caresaathi-medicines");
      const savedReadings = localStorage.getItem("caresaathi-readings");
      const savedSymptoms = localStorage.getItem("caresaathi-symptoms");

      if (savedMedicines) {
        try {
          const parsedMedicines = JSON.parse(savedMedicines);
          if (Array.isArray(parsedMedicines)) {
            setMedicines(parsedMedicines);
          }
        } catch {
          console.error("Could not load saved medicines.");
        }
      }

      if (savedReadings) {
        try {
          const parsedReadings = JSON.parse(savedReadings);
          if (Array.isArray(parsedReadings)) {
            setReadings(parsedReadings);
          }
        } catch {
          console.error("Could not load saved health readings.");
        }
      }
if (savedSymptoms) {
  try {
    const parsedSymptoms = JSON.parse(savedSymptoms);

    if (Array.isArray(parsedSymptoms)) {
      setSymptoms(parsedSymptoms);
    }
  } catch {
    console.error("Could not load saved symptoms.");
  }
} else {
  setSymptoms([]);
}
      setLoaded(true);
    }

    loadDashboardData();

    // Refresh when the caregiver page becomes active again
    window.addEventListener("focus", loadDashboardData);

    return () => {
      window.removeEventListener("focus", loadDashboardData);
    };
  }, []);
// Load the saved emergency contact
useEffect(() => {
  const savedContact = localStorage.getItem("caresaathi-emergency-contact");

  if (savedContact) {
    setEmergencyContact(savedContact);
    setContactInput(savedContact);
  }
}, []);

function saveEmergencyContact() {
  const cleanedNumber = contactInput.trim();

  if (!/^\+?[0-9\s-]{7,15}$/.test(cleanedNumber)) {
    alert("Please enter a valid contact number.");
    return;
  }

  localStorage.setItem("caresaathi-emergency-contact", cleanedNumber);
  setEmergencyContact(cleanedNumber);
  alert("Emergency contact saved successfully.");
}
  const completed = medicines.filter((medicine) => medicine.taken).length;
  const pending = medicines.length - completed;
  const latest = readings[0];
  const symptomCount = symptoms.length;

  return (
    <main className="min-h-screen bg-[#F4F8F6] text-[#24463D]">

      {/* Navigation */}
      <Navigation />
      

      <div className="max-w-6xl mx-auto px-6 py-10">

        {/* Page heading */}
        <header className="mb-8">
          <p className="text-sm font-semibold tracking-[0.2em] uppercase text-[#57917D]">
            Family connection
          </p>

          <h1 className="text-4xl font-bold mt-3">
            Caregiver Dashboard
          </h1>

          <p className="text-[#71847C] mt-3 max-w-2xl">
            Stay connected with your loved one's daily health and medication
            routine, even when you are away.
          </p>
        </header>

        {/* Profile card */}
        <section className="bg-white rounded-3xl shadow-sm p-7 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <div className="w-20 h-20 rounded-full bg-[#E2F1EB] flex items-center justify-center text-4xl">
              👵
            </div>

            <div className="flex-1">
              <p className="text-sm font-semibold tracking-wider uppercase text-[#57917D]">
                Connected family member · Demo
              </p>
              <h2 className="text-2xl font-bold mt-1">Lakshmi Devi</h2>
              <p className="text-[#71847C] mt-1">
                Age 72 · Sample elderly profile
              </p>
            </div>

            <span className="bg-[#E2F1EB] text-[#267B67] px-4 py-2 rounded-full text-sm font-semibold w-fit">
              Demo connection
            </span>
          </div>
        </section>

        {/* Overview cards */}
        <section className="grid grid-cols-1 sm:grid-cols-4 gap-6 mb-6">

          <div className="bg-white rounded-2xl p-7 shadow-sm">
            <p className="text-sm text-[#71847C]">Medication confirmed</p>
            <p className="text-3xl font-bold text-[#267B67] mt-3">
              {loaded ? `${completed} / ${medicines.length}` : "—"}
            </p>
            <p className="text-sm text-[#71847C] mt-2">
              User-confirmed doses
            </p>
          </div>

          <div className="bg-white rounded-2xl p-7 shadow-sm">
            <p className="text-sm text-[#71847C]">Pending confirmations</p>
            <p className="text-3xl font-bold text-[#B77936] mt-3">
              {loaded ? pending : "—"}
            </p>
            <p className="text-sm text-[#71847C] mt-2">
              Scheduled doses
            </p>
          </div>

          <div className="bg-white rounded-2xl p-7 shadow-sm">
            <p className="text-sm text-[#71847C]">Health readings</p>
            <p className="text-3xl font-bold text-[#267B67] mt-3">
              {loaded ? readings.length : "—"}
            </p>
            <p className="text-sm text-[#71847C] mt-2">
              Sample readings recorded
            </p>
          </div>
<div className="bg-white rounded-2xl p-7 shadow-sm">
  <p className="text-sm text-[#71847C]">Recorded symptoms</p>
  <p className="text-3xl font-bold text-[#267B67] mt-3">
    {loaded ? symptomCount : "—"}
  </p>
  <p className="text-sm text-[#71847C] mt-2">
    User-reported entries
  </p>
</div>
        </section>

        {/* Medication section */}
        <section className="bg-white rounded-3xl shadow-sm p-7 mb-6">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-6">
            <div>
              <p className="text-sm font-semibold tracking-wider uppercase text-[#57917D]">
                Daily routine
              </p>
              <h2 className="text-2xl font-bold mt-1">
                Medication Overview
              </h2>
            </div>

            <a
              href="/medicines"
              className="text-[#267B67] font-semibold text-sm hover:underline"
            >
              View schedule →
            </a>
          </div>

          {!loaded ? (
            <p className="text-sm text-[#71847C]">
              Loading medication schedule...
            </p>
          ) : medicines.length === 0 ? (
            <p className="text-sm text-[#71847C]">
              No medicines have been added yet.
            </p>
          ) : (
            <div className="space-y-4">
              {medicines.map((medicine) => (
                <div
                  key={medicine.id}
                  className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 border-b border-[#E8EFEB] pb-4 last:border-0 last:pb-0"
                >
                  <div>
                    <h3 className="font-semibold">{medicine.name}</h3>

                    <p className="text-sm text-[#71847C] mt-1">
                      {medicine.dosage} · {medicine.time}
                    </p>

                    <p className="text-sm text-[#71847C] mt-1">
                      {medicine.instructions}
                    </p>
                  </div>

                  <span
                    className={`text-sm font-semibold px-4 py-2 rounded-full w-fit ${
                      medicine.taken
                        ? "bg-[#E2F1EB] text-[#267B67]"
                        : "bg-[#FBF0E2] text-[#A66B28]"
                    }`}
                  >
                    {medicine.taken ? "Confirmed" : "Pending"}
                  </span>
                </div>
              ))}
            </div>
          )}

          <p className="text-xs text-[#87968F] mt-5">
            Sample schedule only. A confirmation is user-reported and does not
            prove that a medicine was consumed.
          </p>
        </section>

        {/* Health summary */}
        <section className="bg-white rounded-3xl shadow-sm p-7 mb-6">
          <div className="mb-6">
            <p className="text-sm font-semibold tracking-wider uppercase text-[#57917D]">
              Health at a glance
            </p>
            <h2 className="text-2xl font-bold mt-1">
              Latest Health Summary
            </h2>
          </div>

          {!loaded ? (
            <p className="text-sm text-[#71847C]">
              Loading health readings...
            </p>
          ) : !latest ? (
            <p className="text-sm text-[#71847C]">
              No health readings have been recorded yet. Add a sample reading
              from the Health Dashboard to see it here.
            </p>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">

                <div className="bg-[#F4F8F6] rounded-2xl p-5">
                  <p className="text-sm text-[#71847C]">Blood Pressure</p>
                  <p className="text-3xl font-bold mt-3">
                    {latest.bloodPressure}
                  </p>
                  <p className="text-xs text-[#87968F] mt-2">
                    mmHg · Sample
                  </p>
                </div>

                <div className="bg-[#F4F8F6] rounded-2xl p-5">
                  <p className="text-sm text-[#71847C]">Heart Rate</p>
                  <p className="text-3xl font-bold mt-3">
                    {latest.heartRate}
                  </p>
                  <p className="text-xs text-[#87968F] mt-2">
                    bpm · Sample
                  </p>
                </div>

                <div className="bg-[#F4F8F6] rounded-2xl p-5">
                  <p className="text-sm text-[#71847C]">Blood Glucose</p>
                  <p className="text-3xl font-bold mt-3">
                    {latest.glucose}
                  </p>
                  <p className="text-xs text-[#87968F] mt-2">
                    mg/dL · Sample
                  </p>
                </div>

              </div>

              <p className="text-xs text-[#87968F] mt-4">
                Latest recorded sample: {latest.date}
              </p>
            </>
          )}

          <a
            href="/health"
            className="inline-block mt-5 text-[#267B67] font-semibold text-sm hover:underline"
          >
            View health history →
          </a>
        </section>
{/* Recent Symptoms */}
<section className="bg-white rounded-3xl shadow-sm p-7 mb-6">
  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-6">
    <div>
      <p className="text-sm font-semibold tracking-wider uppercase text-[#57917D]">
        Personal health journal
      </p>

      <h2 className="text-2xl font-bold mt-1">
        Recent Symptoms
      </h2>

      <p className="text-sm text-[#71847C] mt-2">
        Symptoms recorded by your family member.
      </p>
    </div>

    <a
      href="/symptoms"
      className="text-[#267B67] font-semibold text-sm hover:underline"
    >
      Open Symptom Journal →
    </a>
  </div>

  {!loaded ? (
    <p className="text-sm text-[#71847C]">
      Loading symptom entries...
    </p>
  ) : symptoms.length === 0 ? (
    <div className="bg-[#F4F8F6] rounded-2xl p-6 text-center">
      <p className="font-semibold">
        No symptoms recorded yet.
      </p>

      <p className="text-sm text-[#71847C] mt-2">
        New entries will appear here when they are saved in the Symptom Journal.
      </p>
    </div>
  ) : (
    <div className="space-y-4">
      {symptoms.slice(0, 5).map((symptom) => (
        <div
          key={symptom.id}
          className="border-b border-[#E8EFEB] pb-4 last:border-0 last:pb-0"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span
              className={`text-xs font-semibold px-3 py-1.5 rounded-full ${
                symptom.severity === "Severe"
                  ? "bg-red-100 text-red-700"
                  : symptom.severity === "Moderate"
                  ? "bg-amber-100 text-amber-700"
                  : "bg-green-100 text-green-700"
              }`}
            >
              {symptom.severity} severity
            </span>

            <span className="text-xs text-[#87968F]">
              {symptom.date}
            </span>
          </div>

          <p className="mt-3 leading-relaxed">
            {symptom.description}
          </p>
        </div>
      ))}
    </div>
  )}

  <p className="text-xs text-[#87968F] mt-5">
    These are user-reported symptoms, not clinical assessments or diagnoses.
    This prototype does not send real-time alerts to caregivers.
  </p>
</section>
{/* Daily Care Summary */}
<section className="bg-white rounded-3xl shadow-sm p-7 mb-6">
  <p className="text-sm font-semibold tracking-wider uppercase text-[#57917D]">
    Daily overview
  </p>

  <h2 className="text-2xl font-bold mt-1">
    Daily Care Summary
  </h2>

  <p className="text-sm text-[#71847C] mt-2">
    A quick overview of the saved medication confirmations and health readings.
  </p>

  {/* Medication progress */}
  <div className="mt-7">
    <div className="flex justify-between items-center gap-3">
      <h3 className="font-semibold">Medication Progress</h3>
      <span className="text-sm font-semibold text-[#267B67]">
        {loaded ? `${completed} of ${medicines.length} confirmed` : "Loading..."}
      </span>
    </div>

    <div className="w-full bg-[#E8EFEB] rounded-full h-3 mt-3 overflow-hidden">
      <div
        className="bg-[#267B67] h-3 rounded-full transition-all"
        style={{
          width: medicines.length > 0
            ? `${(completed / medicines.length) * 100}%`
            : "0%",
        }}
      />
    </div>

    <p className="text-sm text-[#71847C] mt-2">
      {loaded
        ? `${pending} medicine(s) awaiting user confirmation.`
        : "Loading medication information..."}
    </p>
  </div>

  {/* Latest health readings */}
  <div className="mt-8">
    <h3 className="font-semibold mb-4">Latest Health Readings</h3>

    {!loaded ? (
      <p className="text-sm text-[#71847C]">Loading readings...</p>
    ) : !latest ? (
      <p className="text-sm text-[#71847C]">
        No health readings recorded yet.
      </p>
    ) : (
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-[#F4F8F6] rounded-2xl p-5">
          <p className="text-sm text-[#71847C]">Blood Pressure</p>
          <p className="text-2xl font-bold mt-2">
            {latest.bloodPressure}
          </p>
          <p className="text-xs text-[#87968F] mt-1">mmHg · Sample</p>
        </div>

        <div className="bg-[#F4F8F6] rounded-2xl p-5">
          <p className="text-sm text-[#71847C]">Heart Rate</p>
          <p className="text-2xl font-bold mt-2">
            {latest.heartRate}
          </p>
          <p className="text-xs text-[#87968F] mt-1">bpm · Sample</p>
        </div>

        <div className="bg-[#F4F8F6] rounded-2xl p-5">
          <p className="text-sm text-[#71847C]">Blood Glucose</p>
          <p className="text-2xl font-bold mt-2">
            {latest.glucose}
          </p>
          <p className="text-xs text-[#87968F] mt-1">mg/dL · Sample</p>
        </div>
      </div>
    )}
  </div>

  <div className="mt-6 p-4 bg-[#F4F8F6] rounded-xl">
    <p className="text-sm font-semibold text-[#267B67]">
      Today's activity
    </p>

    <p className="text-sm text-[#71847C] mt-2">
      {loaded
        ? `${medicines.length} scheduled medicine(s), ${completed} user-confirmed, ${readings.length} saved health reading(s).`
        : "Preparing your daily summary..."}
    </p>
  </div>

  <p className="text-xs text-[#87968F] mt-4">
    This is a demonstration summary based on sample data and user-reported
    confirmations. It does not provide medical assessments.
  </p>
</section>

{/* Emergency & Support */}
<section className="bg-white rounded-3xl shadow-sm p-7 mb-6">
  <p className="text-sm font-semibold tracking-wider uppercase text-[#57917D]">
    Safety and assistance
  </p>

  <h2 className="text-2xl font-bold mt-1">
    Emergency & Support
  </h2>

  <p className="text-sm text-[#71847C] mt-2">
    Keep important emergency contacts accessible.
  </p>

  {/* Emergency number */}
  <div className="mt-6 bg-red-50 border border-red-200 rounded-2xl p-5">
    <div className="flex items-center gap-3">
      <span className="text-3xl">🚨</span>
      <div>
        <h3 className="font-bold text-red-800">
          Emergency Services – India
        </h3>
        <p className="text-sm text-red-700 mt-1">
          National emergency number
        </p>
      </div>
    </div>

    <p className="text-3xl font-bold text-red-800 mt-4">112</p>

    <a
      href="tel:112"
      className="inline-block mt-4 bg-red-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-red-700"
    >
      Call 112
    </a>
  </div>

  {/* Family emergency contact */}
  <div className="mt-6 bg-[#F4F8F6] rounded-2xl p-5">
    <h3 className="font-semibold text-lg">
      Family Emergency Contact
    </h3>

    <p className="text-sm text-[#71847C] mt-2">
      Add a trusted family member's phone number.
    </p>

    <input
      type="tel"
      value={contactInput}
      onChange={(e) => setContactInput(e.target.value)}
      placeholder="Enter phone number"
      className="w-full mt-4 border border-[#DCE7E1] rounded-xl p-3 bg-white outline-none focus:ring-2 focus:ring-[#267B67]"
    />

    <button
      onClick={saveEmergencyContact}
      className="mt-4 bg-[#267B67] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#1D6253]"
    >
      Save Contact
    </button>

    {emergencyContact && (
      <div className="mt-5 border-t border-[#DCE7E1] pt-5">
        <p className="text-sm text-[#71847C]">
          Saved emergency contact
        </p>

        <p className="text-xl font-bold mt-2">
          {emergencyContact}
        </p>

        <a
          href={`tel:${emergencyContact.replace(/[\s-]/g, "")}`}
          className="inline-block mt-4 bg-[#267B67] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#1D6253]"
        >
          📞 Call Family Contact
        </a>
      </div>
    )}
  </div>

  <p className="text-xs text-[#87968F] mt-5">
    Prototype demonstration only. Call buttons open the device's phone
    dialler. CareSaathi does not automatically detect emergencies,
    contact emergency services or send real-time notifications.
  </p>
</section>

        {/* Alerts */}
        <section className="bg-white rounded-3xl shadow-sm p-7 mb-6">
          <p className="text-sm font-semibold tracking-wider uppercase text-[#57917D]">
            Stay informed
          </p>

          <h2 className="text-2xl font-bold mt-1 mb-5">
            Alerts & Notifications
          </h2>

          <div className="bg-[#FBF6ED] border border-[#F0E2C9] rounded-2xl p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">🔔</span>

              <div className="flex-1">
                <h3 className="font-semibold text-[#8A642E]">
                  {pending > 0
                    ? "Pending medication confirmations"
                    : "Medication confirmations complete"}
                </h3>

                <p className="text-sm text-[#927B5D] mt-2">
                  {!loaded
                    ? "Checking medication schedule..."
                    : pending > 0
                    ? `${pending} scheduled medicine(s) have not yet been confirmed.`
                    : "All medicines in this sample schedule have been confirmed by the user."}
                </p>

                {!alertAcknowledged ? (
                  <button
                    onClick={() => setAlertAcknowledged(true)}
                    className="mt-4 bg-[#267B67] text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-[#1D6253] transition"
                  >
                    Acknowledge alert
                  </button>
                ) : (
                  <p className="mt-4 text-sm font-semibold text-[#267B67]">
                    ✓ Alert acknowledged by caregiver.
                  </p>
                )}
              </div>
            </div>
          </div>

          <p className="text-xs text-[#87968F] mt-4">
            Simulated alert for demonstration. This prototype does not send
            real-time caregiver notifications.
          </p>
        </section>

        {/* Footer */}
        <footer className="text-center text-sm text-gray-500 py-8">
  CareSaathi © 2026 | Care that listens. Families stay connected.
</footer>

      </div>
    </main>
  );
}
