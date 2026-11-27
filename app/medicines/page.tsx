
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

const initialMedicines: Medicine[] = [
  {
    id: 1,
    name: "Morning medicine",
    dosage: "1 tablet",
    time: "8:00 AM",
    instructions: "After breakfast",
    taken: false,
  },
  {
    id: 2,
    name: "Afternoon medicine",
    dosage: "1 tablet",
    time: "1:00 PM",
    instructions: "After lunch",
    taken: false,
  },
  {
    id: 3,
    name: "Evening medicine",
    dosage: "1 tablet",
    time: "8:00 PM",
    instructions: "After dinner",
    taken: false,
  },
];

export default function MedicineDashboard() {
  const [medicines, setMedicines] = useState<Medicine[]>(initialMedicines);
const [loaded, setLoaded] = useState(false);

const [newMedicine, setNewMedicine] = useState("");
  const [newDosage, setNewDosage] = useState("1 tablet");
  const [newTime, setNewTime] = useState("9:00 AM");
  const [newInstructions, setNewInstructions] = useState("");
  const [message, setMessage] = useState("");

  const completed = medicines.filter((medicine) => medicine.taken).length;
  const pending = medicines.length - completed;
// Load saved medicines when the page opens
useEffect(() => {
  const savedMedicines = localStorage.getItem("caresaathi-medicines");

  if (savedMedicines) {
    try {
      setMedicines(JSON.parse(savedMedicines));
    } catch {
      console.error("Could not load saved medicines.");
    }
  }

  setLoaded(true);
}, []);

// Save medicines whenever the schedule changes
useEffect(() => {
  if (loaded) {
    localStorage.setItem(
      "caresaathi-medicines",
      JSON.stringify(medicines)
    );
  }
}, [medicines, loaded]);
  function toggleMedicine(id: number) {
    setMedicines((previous) =>
      previous.map((medicine) =>
        medicine.id === id
          ? { ...medicine, taken: !medicine.taken }
          : medicine
      )
    );

    setMessage("Medication confirmation updated. This is a user-reported confirmation, not proof that a dose was consumed.");
  }

  function addMedicine() {
    if (!newMedicine.trim()) {
      setMessage("Please enter a medicine name.");
      return;
    }

    const medicine: Medicine = {
      id: Date.now(),
      name: newMedicine.trim(),
      dosage: newDosage,
      time: newTime,
      instructions: newInstructions.trim() || "Follow verified prescription",
      taken: false,
    };

    setMedicines((previous) => [...previous, medicine]);
    setNewMedicine("");
    setNewDosage("1 tablet");
    setNewTime("9:00 AM");
    setNewInstructions("");
    setMessage("Medicine added to your sample schedule.");
  }

  return (
    <main className="min-h-screen bg-[#F4F8F6] text-[#24463D]">
     <Navigation />

      <section className="max-w-5xl mx-auto px-6 py-10">
        <p className="text-sm uppercase tracking-widest text-[#57917D] font-semibold">
          Medication management
        </p>

        <h1 className="text-4xl font-bold mt-3">
          My Medicines
        </h1>

        <p className="text-gray-600 mt-3">
          Keep track of your daily medication schedule.
        </p>

        <div className="mt-6 bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-900">
          <strong>Demo data:</strong> These are sample medicines and
          schedules. Replace them only with information from a verified
          prescription. CareSaathi does not recommend medicines or doses.
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-8">
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <p className="text-gray-500">Total medicines</p>
            <p className="text-3xl font-bold mt-2">{medicines.length}</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <p className="text-gray-500">Confirmed by user</p>
            <p className="text-3xl font-bold text-[#267B67] mt-2">
              {completed}
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <p className="text-gray-500">Awaiting confirmation</p>
            <p className="text-3xl font-bold text-amber-600 mt-2">
              {pending}
            </p>
          </div>
        </div>

        <div className="mt-10">
          <h2 className="text-2xl font-bold mb-5">
            Today's Medication Schedule
          </h2>

          <div className="space-y-4">
            {medicines.map((medicine) => (
              <div
                key={medicine.id}
                className="bg-white rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-5"
              >
                <div>
                  <h3 className="text-xl font-semibold">
                    {medicine.name}
                  </h3>

                  <p className="text-gray-500 mt-2">
                    {medicine.dosage} · {medicine.time}
                  </p>

                  <p className="text-sm text-gray-500 mt-1">
                    {medicine.instructions}
                  </p>

                  <p
                    className={`text-sm font-semibold mt-3 ${
                      medicine.taken
                        ? "text-[#267B67]"
                        : "text-amber-600"
                    }`}
                  >
                    {medicine.taken
                      ? "✓ Confirmed by user"
                      : "Awaiting confirmation"}
                  </p>
                </div>

                <button
                  onClick={() => toggleMedicine(medicine.id)}
                  className={`px-6 py-3 rounded-full font-semibold ${
                    medicine.taken
                      ? "bg-gray-100 text-gray-700"
                      : "bg-[#267B67] text-white hover:bg-[#1D6253]"
                  }`}
                >
                  {medicine.taken ? "Undo confirmation" : "Confirm taken"}
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 bg-white rounded-2xl p-7 shadow-sm">
          <h2 className="text-2xl font-bold">Add a Medicine</h2>

          <p className="text-gray-500 mt-2">
            Add a medicine from your verified prescription.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-6">
            <div>
              <label className="block text-sm font-semibold mb-2">
                Medicine name
              </label>
              <input
                value={newMedicine}
                onChange={(e) => setNewMedicine(e.target.value)}
                placeholder="Enter medicine name"
                className="w-full border rounded-xl p-3"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Dosage
              </label>
              <input
                value={newDosage}
                onChange={(e) => setNewDosage(e.target.value)}
                placeholder="As prescribed"
                className="w-full border rounded-xl p-3"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Scheduled time
              </label>
              <input
                type="time"
                value={newTime}
                onChange={(e) => setNewTime(e.target.value)}
                className="w-full border rounded-xl p-3"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Instructions
              </label>
              <input
                value={newInstructions}
                onChange={(e) => setNewInstructions(e.target.value)}
                placeholder="e.g. After breakfast"
                className="w-full border rounded-xl p-3"
              />
            </div>
          </div>

          <button
            onClick={addMedicine}
            className="mt-6 bg-[#267B67] text-white px-7 py-3 rounded-full font-semibold hover:bg-[#1D6253]"
          >
            + Add Medicine
          </button>

          {message && (
            <p className="mt-5 text-sm text-[#267B67]">
              {message}
            </p>
          )}
        </div>
      </section>

      <footer className="text-center text-sm text-gray-500 py-8">
        CareSaathi © 2026 | Care that listens. Families that stay connected.
      </footer>
    </main>
  );
}
