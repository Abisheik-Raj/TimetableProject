import { timetable } from "../data/timetable";

export default function Timetable() {
  return (
    <div className="p-4 space-y-4">
      <h1 className="text-2xl font-bold text-center">My Timetable</h1>

      {timetable.map((slot, index) => (
        <div
          key={index}
          className="p-4 rounded-xl shadow-md bg-white border"
        >
          <p className="font-semibold">{slot.day}</p>
          <p>{slot.subject}</p>
          <p className="text-sm text-gray-500">{slot.time}</p>
          <p className="text-sm">Room: {slot.room}</p>
        </div>
      ))}
    </div>
  );
}
