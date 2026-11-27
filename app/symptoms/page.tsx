
"use client";

import { useEffect, useState } from "react";
import Navigation from "../components/Navigation";

type Symptom = {
  id: number;
  description: string;
  severity: "Mild" | "Moderate" | "Severe";
  date: string;
};

export default function SymptomsPage() {
  const [symptoms, setSymptoms] = useState<Symptom[]>([]);
  const [description, setDescription] = useState("");
  const [severity, setSeverity] =
    useState<"Mild" | "Moderate" | "Severe">("Mild");
  const [loaded, setLoaded] = useState(false);

  // Load saved symptoms
  useEffect(() => {
    const saved = localStorage.getItem("caresaathi-symptoms");

    if (saved) {
      try {
        const parsed = JSON.parse(saved);

        if (Array.isArray(parsed)) {
          setSymptoms(parsed);
        }
      } catch {
        console.error("Could not load saved symptoms.");
      }
    }

    setLoaded(true);
  }, []);

  // Save symptoms whenever they change
  useEffect(() => {
    if (loaded) {
      localStorage.setItem(
        "caresaathi-symptoms",
        JSON.stringify(symptoms)
      );
    }
  }, [symptoms, loaded]);

  function addSymptom(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!description.trim()) {
      alert("Please describe how you are feeling.");
      return;
    }

    const newSymptom: Symptom = {
      id: Date.now(),
      description: description.trim(),
      severity,
      date: new Date().toLocaleString("en-IN"),
    };

    setSymptoms((previous) => [newSymptom, ...previous]);
    setDescription("");
    setSeverity("Mild");
  }

  function deleteSymptom(id: number) {
    setSymptoms((previous) =>
      previous.filter((symptom) => symptom.id !== id)
    );
  }

  return (
    <main className="min-h-screen bg-[#F4F8F6] text-[#24463D]">
      <Navigation />

      <section className="max-w-5xl mx-auto px-6 py-10">
        <p className="text-sm uppercase tracking-widest text-[#57917D] font-semibold">
          Personal Health Journal
        </p>

        <h1 className="text-4xl font-bold mt-3">
          Symptom Journal
        </h1>

        <p className="text-gray-600 mt-3">
          Record how you are feeling and keep your family informed.
        </p>

        {/* Add Symptom Form */}
        <div className="mt-8 bg-white rounded-2xl p-7 shadow-sm">
          <h2 className="text-2xl font-bold">
            How are you feeling today?
          </h2>

          <p className="text-gray-500 mt-2">
            Describe what you are experiencing in your own words.
          </p>

          <form onSubmit={addSymptom} className="mt-6 space-y-5">
            <div>
              <label
                htmlFor="description"
                className="block text-sm font-semibold mb-2"
              >
                Describe your symptoms
              </label>

              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="For example: I have been experiencing a headache..."
                rows={4}
                className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-[#267B67]"
              />
            </div>

            <div>
              <label
                htmlFor="severity"
                className="block text-sm font-semibold mb-2"
              >
                How severe does it feel?
              </label>

              <select
                id="severity"
                value={severity}
                onChange={(e) =>
                  setSeverity(
                    e.target.value as "Mild" | "Moderate" | "Severe"
                  )
                }
                className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-[#267B67]"
              >
                <option value="Mild">Mild</option>
                <option value="Moderate">Moderate</option>
                <option value="Severe">Severe</option>
              </select>
            </div>

            <button
              type="submit"
              className="bg-[#267B67] text-white px-7 py-3 rounded-full font-semibold hover:bg-[#1D6253] transition"
            >
              + Save Symptom Entry
            </button>
          </form>
        </div>

        {/* Recent Symptoms */}
        <div className="mt-10">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <h2 className="text-2xl font-bold">
              Recent Entries
            </h2>

            <span className="text-sm font-semibold text-[#267B67]">
              {symptoms.length} entries
            </span>
          </div>

          {!loaded ? (
            <p className="text-gray-500">
              Loading symptom entries...
            </p>
          ) : symptoms.length === 0 ? (
            <div className="bg-white rounded-2xl p-7 shadow-sm">
              <p className="font-semibold">
                No symptoms recorded yet.
              </p>

              <p className="text-gray-500 mt-2">
                Your saved entries will appear here.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {symptoms.map((symptom) => (
                <div
                  key={symptom.id}
                  className="bg-white rounded-2xl p-6 shadow-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="text-lg font-semibold">
                      Symptom Entry
                    </h3>

                    <span
                      className={`text-sm font-semibold px-3 py-1 rounded-full ${
                        symptom.severity === "Severe"
                          ? "bg-red-100 text-red-700"
                          : symptom.severity === "Moderate"
                          ? "bg-amber-100 text-amber-700"
                          : "bg-green-100 text-green-700"
                      }`}
                    >
                      {symptom.severity} severity
                    </span>
                  </div>

                  <p className="text-gray-500 text-sm mt-2">
                    {symptom.date}
                  </p>

                  <p className="mt-4 leading-relaxed">
                    {symptom.description}
                  </p>

                  <button
                    type="button"
                    onClick={() => deleteSymptom(symptom.id)}
                    className="mt-5 text-sm font-semibold text-red-600 hover:underline"
                  >
                    Delete entry
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Important Disclaimer */}
        <div className="mt-8 bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-900">
          <strong>Important:</strong> This journal only stores symptoms
          reported by the user. It does not diagnose conditions or provide
          medical advice. Do not rely on this prototype for urgent care.
          Seek immediate medical help for severe or emergency symptoms.
        </div>
      </section>

      <footer className="text-center text-sm text-gray-500 py-8">
        CareSaathi © 2026 | Care that listens. Families that stay connected.
      </footer>
    </main>
  );
}
