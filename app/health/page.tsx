
"use client";

import { useEffect, useState } from "react";
import Navigation from "../components/Navigation";

type Reading = {
  date: string;
  bloodPressure: string;
  heartRate: number;
  glucose: number;
};

const initialReadings: Reading[] = [
  {
    date: "Today, 9:00 AM",
    bloodPressure: "120/80",
    heartRate: 72,
    glucose: 105,
  },
  {
    date: "Yesterday, 9:15 AM",
    bloodPressure: "122/82",
    heartRate: 75,
    glucose: 110,
  },
  {
    date: "25 Nov, 9:30 AM",
    bloodPressure: "118/78",
    heartRate: 70,
    glucose: 102,
  },
];

export default function HealthDashboard() {
  const [readings, setReadings] = useState<Reading[]>(initialReadings);
  const [loaded, setLoaded] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");

  // Load saved readings
  useEffect(() => {
    const savedReadings = localStorage.getItem("caresaathi-readings");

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

    setLoaded(true);
  }, []);

  // Save readings whenever they change
  useEffect(() => {
    if (loaded) {
      localStorage.setItem(
        "caresaathi-readings",
        JSON.stringify(readings)
      );
    }
  }, [readings, loaded]);

  const latest = readings[0];

  function addSampleReading() {
    const newReading: Reading = {
      date: `Sample added · ${new Date().toLocaleString("en-IN")}`,
      bloodPressure: "135/88",
      heartRate: 96,
      glucose: 145,
    };

    setReadings((previous) => [newReading, ...previous]);

    setAlertMessage(
      "New sample reading added. Please review the values with a healthcare professional if they are real measurements."
    );
  }

  return (
    <main className="min-h-screen bg-[#F4F8F6] text-[#24463D]">
      <Navigation />

      <section className="max-w-6xl mx-auto px-6 py-10">
        <p className="text-sm uppercase tracking-widest text-[#57917D] font-semibold">
          Health monitoring
        </p>

        <h1 className="text-4xl font-bold mt-3">
          Your Health Dashboard
        </h1>

        <p className="text-gray-600 mt-3">
          Keep track of your health readings in one place.
        </p>

        <div className="mt-6 rounded-xl bg-amber-50 border border-amber-200 p-4 text-amber-900 text-sm">
          <strong>Prototype demonstration:</strong> All readings displayed
          here are simulated sample data, not actual patient measurements
          or medical assessments.
        </div>

        <h2 className="text-2xl font-bold mt-10 mb-5">
          Latest Health Readings
        </h2>

        {!loaded ? (
          <p className="text-gray-500">Loading health readings...</p>
        ) : !latest ? (
          <p className="text-gray-500">No health readings available yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-7 shadow-sm">
              <div className="text-3xl">❤️</div>
              <p className="text-gray-500 mt-4">Blood Pressure</p>
              <p className="text-3xl font-bold mt-2">
                {latest.bloodPressure}
              </p>
              <p className="text-sm text-gray-500 mt-2">
                mmHg · Sample reading
              </p>
            </div>

            <div className="bg-white rounded-2xl p-7 shadow-sm">
              <div className="text-3xl">💓</div>
              <p className="text-gray-500 mt-4">Heart Rate</p>
              <p className="text-3xl font-bold mt-2">
                {latest.heartRate}
              </p>
              <p className="text-sm text-gray-500 mt-2">
                bpm · Sample reading
              </p>
            </div>

            <div className="bg-white rounded-2xl p-7 shadow-sm">
              <div className="text-3xl">🩸</div>
              <p className="text-gray-500 mt-4">Blood Glucose</p>
              <p className="text-3xl font-bold mt-2">
                {latest.glucose}
              </p>
              <p className="text-sm text-gray-500 mt-2">
                mg/dL · Sample reading
              </p>
            </div>
          </div>
        )}

        <div className="mt-10 bg-white rounded-2xl p-7 shadow-sm">
          <h2 className="text-2xl font-bold">
            Recent Reading History
          </h2>

          <div className="overflow-x-auto mt-6">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b text-gray-500 text-sm">
                  <th className="py-3">Date</th>
                  <th className="py-3">Blood Pressure</th>
                  <th className="py-3">Heart Rate</th>
                  <th className="py-3">Glucose</th>
                </tr>
              </thead>

              <tbody>
                {readings.map((reading, index) => (
                  <tr key={`${reading.date}-${index}`} className="border-b">
                    <td className="py-4">{reading.date}</td>
                    <td className="py-4">{reading.bloodPressure}</td>
                    <td className="py-4">{reading.heartRate} bpm</td>
                    <td className="py-4">{reading.glucose} mg/dL</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-8 bg-white rounded-2xl p-7 shadow-sm">
          <h2 className="text-2xl font-bold">Health Alerts</h2>

          <p className="text-gray-500 mt-2">
            Demonstrate how CareSaathi displays a new reading alert.
          </p>

          <button
            onClick={addSampleReading}
            className="mt-5 bg-[#267B67] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#1D6253]"
          >
            + Add sample reading
          </button>

          {alertMessage && (
            <div className="mt-5 p-4 bg-amber-50 border border-amber-200 rounded-xl text-amber-900">
              {alertMessage}
            </div>
          )}
        </div>
      </section>

      <footer className="text-center text-sm text-gray-500 py-8">
        CareSaathi © 2026 | Care that listens. Families that stay connected.
      </footer>
    </main>
  );
}
