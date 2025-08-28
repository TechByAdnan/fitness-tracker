import { useState, useEffect, useRef } from "react";

// ✅ Stopwatch Hook so we don’t repeat code
function useStopwatch() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  const start = () => setIsRunning(true);
  const pause = () => setIsRunning(false);
  const reset = () => {
    setIsRunning(false);
    setTime(0);
  };

  const formatTime = (t) => {
    const minutes = String(Math.floor(t / 60)).padStart(2, "0");
    const seconds = String(t % 60).padStart(2, "0");
    return `${minutes}:${seconds}`;
  };

  return { time: formatTime(time), start, pause, reset };
}

// ✅ Reusable Card Component
function CardioCard({ title, description, img }) {
  const { time, start, pause, reset } = useStopwatch();

  return (
    <div className="max-w-md mx-auto bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-2xl transition duration-300 m-6">
      <img src={img} alt={title} className="w-full h-48 object-cover" />
      <div className="p-6">
        <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
        <p className="text-gray-600 mt-2">{description}</p>

        {/* Stopwatch */}
        <div className="mt-6 bg-gray-100 p-4 rounded-lg text-center">
          <h3 className="text-xl font-semibold mb-2">⏱ Stopwatch</h3>
          <div className="text-3xl font-mono mb-4">{time}</div>
          <div className="flex justify-center gap-3">
            <button
              onClick={start}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
            >
              Start
            </button>
            <button
              onClick={pause}
              className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition"
            >
              Pause
            </button>
            <button
              onClick={reset}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
            >
              Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ✅ Main Component with 6 features
export default function CardioWorkouts() {
  const workouts = [
    {
      title: "Running",
      description:
        "Running improves endurance, cardiovascular health, and burns calories quickly.",
      img: "https://plus.unsplash.com/premium_photo-1661690581633-7faa67c83002?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDEwfHx8ZW58MHx8fHx8",
    },
    {
      title: "Cycling",
      description:
        "Cycling strengthens your legs, improves stamina, and is a low-impact cardio workout.",
      img: "https://media.istockphoto.com/id/894242814/photo/cheerful-male-athlete-talking-to-his-friend-on-exercising-training-in-a-health-club.webp?a=1&b=1&s=612x612&w=0&k=20&c=hcQdo0TqVi04aHtJLuPzTbv32XyrV7sQz3mrGCSO378=",
    },
    {
      title: "Jump Rope",
      description:
        "Jump rope enhances coordination, burns calories fast, and improves heart health.",
      img: "https://media.istockphoto.com/id/1222453953/photo/young-man-training-with-his-jump-rope-in-the-gym.webp?a=1&b=1&s=612x612&w=0&k=20&c=5Z6Dg1j_nbHsa7cMqWDWcswhUzYtlZSNF2d1O4B0OWc=",
    },
    {
      title: "Swimming",
      description:
        "Swimming is a full-body workout that boosts lung capacity and strengthens muscles.",
      img: "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8c3dpbW1pbmd8ZW58MHx8MHx8fDA%3D",
    },
    {
      title: "Rowing",
      description:
        "Rowing works the upper and lower body while improving cardiovascular endurance.",
      img: "https://media.istockphoto.com/id/1022304514/photo/austin-rowing.webp?a=1&b=1&s=612x612&w=0&k=20&c=2RoSFtGEYSiFi8iCYHYZDXJ1veA3fomwbN_UKWDv8wg=",
    },
    {
      title: "HIIT",
      description:
        "High-Intensity Interval Training burns fat quickly and improves overall stamina.",
      img: "https://media.istockphoto.com/id/1332405544/photo/asian-indian-mid-adult-macho-man-practicing-battle-rope-in-gym.webp?a=1&b=1&s=612x612&w=0&k=20&c=RO0D7O1bfmJ5Ml_-sO6cjdTJ6l8-hvTvYCzrvnw7cfc=",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
      {workouts.map((w, i) => (
        <CardioCard key={i} {...w} />
      ))}
    </div>
  );
}
