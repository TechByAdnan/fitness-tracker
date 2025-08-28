import { useState, useEffect } from "react";

const yogaPoses = [
  {
    name: "Cobra Pose",
    description: "Stretches spine, relieves back pain.",
    image:
      "https://plus.unsplash.com/premium_photo-1682088278470-0a95814e846d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Q29icmElMjBZb2dhJTIwUG9zZXxlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    name: "Tree Pose",
    description: "Improves balance and concentration.",
    image:
      "https://media.istockphoto.com/id/498058082/photo/warrior-pose-from-yoga.webp?a=1&b=1&s=612x612&w=0&k=20&c=6NJYLf79BADo0IBNNynexxFPMCmRpQzPMkL8DIgTb8Y=",
  },
  {
    name: "Child’s Pose",
    description: "Relaxes body and mind.",
    image:
      "https://images.unsplash.com/photo-1658281381502-8f73b17b0253?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2hpbGQncyUyMFlvZ2ElMjBQb3NlfGVufDB8fDB8fHww",
  },
  {
    name: "Downward Dog",
    description: "Strengthens arms, legs and stretches body.",
    image:
      "https://media.istockphoto.com/id/628497814/photo/athlete-in-downward-facing-dog-position-on-shore.webp?a=1&b=1&s=612x612&w=0&k=20&c=VBCewz4Uh57gWC_t0CwbKe6vZ4G7nhFv8eUictM9WRE=",
  },
  {
    name: "Mountain Pose",
    description: "Improves posture and stability.",
    image:
      "https://media.istockphoto.com/id/1134074158/photo/digital-detox-in-garmisch-partenkirchen-germany.webp?a=1&b=1&s=612x612&w=0&k=20&c=IYj8SsebST_iNUY70ybptFqrhiMPUTjIUOx729VjALg=",
  },
  {
    name: "Warrior I",
    description: "Strengthens legs and opens chest.",
    image:
      "https://media.istockphoto.com/id/1226652070/photo/warrior-pose-on-sunset.webp?a=1&b=1&s=612x612&w=0&k=20&c=sSs-Z9rtTKPbnzhYG4a9eK3RWUN88BwwdFHZz7mAoME=",
  },
  {
    name: "Warrior II",
    description: "Builds stamina and strengthens core.",
    image:
      "https://media.istockphoto.com/id/92155001/photo/yoga-warrior-ii.webp?a=1&b=1&s=612x612&w=0&k=20&c=ngDbs4d5G_9xC80CapEcd3AdCINGbxqevkvFbcrSueE=",
  },
  {
    name: "Triangle Pose",
    description: "Stretches spine and improves digestion.",
    image:
      "https://media.istockphoto.com/id/517705606/photo/young-woman-doing-yoga-meditation-and-stretching-exercises.webp?a=1&b=1&s=612x612&w=0&k=20&c=qSfMbDV8qEFYaVnu22aAn-uQIKGPT_t9SdgRp7_ZcDw=",
  },
  {
    name: "Bridge Pose",
    description: "Strengthens back, relieves stress.",
    image:
      "https://plus.unsplash.com/premium_photo-1713908274641-63384cddfac7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YnJpZGdlJTIweW9nYSUyMFBvc2V8ZW58MHx8MHx8fDA%3D",
  },
  {
    name: "Seated Forward Bend",
    description: "Calms mind and stretches hamstrings.",
    image:
      "https://media.istockphoto.com/id/863580848/photo/fitness-woman-working-out-on-yoga-mat.webp?a=1&b=1&s=612x612&w=0&k=20&c=-WYsR6O1OL7N20Owq8vhUFqfqTRqn6TuTG1PlihVJdg=",
  },
  {
    name: "Camel Pose",
    description: "Opens chest and improves flexibility.",
    image:
      "https://media.istockphoto.com/id/1400780034/photo/active-senior-woman-doing-camel-pose-or-ustrasana-exercise-at-park.webp?a=1&b=1&s=612x612&w=0&k=20&c=exX-lyutJEMbwaY3WSmFWK27mhlP8h3WIB5V3jaJ4X0=",
  },
  {
    name: "Plank Pose",
    description: "Strengthens arms, shoulders and core.",
    image:
      "https://media.istockphoto.com/id/498767528/photo/young-man-exercising-outdoor.webp?a=1&b=1&s=612x612&w=0&k=20&c=CN4yp6WmlJ4LXVkBdMHaRVY4ygV-_zH02Sc53SdFG1o=",
  },
  {
    name: "Boat Pose",
    description: "Improves core strength and balance.",
    image:
      "https://plus.unsplash.com/premium_photo-1682088262702-c57afbb99c9f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Ym9hdCUyMFBvc2V8ZW58MHx8MHx8fDA%3D",
  },
  {
    name: "Cat-Cow Pose",
    description: "Increases spine flexibility.",
    image:
      "https://media.istockphoto.com/id/1498083761/photo/side-view-of-young-attractive-caucasian-woman-in-black-and-white-sportswear-practicing-or.webp?a=1&b=1&s=612x612&w=0&k=20&c=veF8JAXJWaUrwmEyuACZXKQR0bfkoMJP4Ep7IrDzFLQ=",
  },
  {
    name: "Lotus Pose",
    description: "Promotes relaxation and meditation.",
    image:
      "https://media.istockphoto.com/id/1178353856/photo/a-young-man-meditates-in-a-lotus-position-over-the-ganges-river-in-rishikesh-at-the-sunset.webp?a=1&b=1&s=612x612&w=0&k=20&c=ExhW9XRnuoMKLYmrh6YudP4z_R9Ib2JdbGFxURSn1mY=",
  },
  {
    name: "Bow Pose",
    description: "Strengthens back and opens shoulders.",
    image:
      "https://media.istockphoto.com/id/579143500/photo/woman-doing-ashtanga-vinyasa-yoga-asana-dhanurasana-bow-pose.webp?a=1&b=1&s=612x612&w=0&k=20&c=BJzmFja92lDlUleUZ_Tu4_K9j9T4_x8d9wGbMlkMdCo=",
  },
  {
    name: "Corpse Pose",
    description: "Relaxes body and mind deeply.",
    image:
      "https://media.istockphoto.com/id/1288230162/photo/young-woman-relaxes-on-car-roof-at-mountain-pass-in-the-morning.webp?a=1&b=1&s=612x612&w=0&k=20&c=DAq59oaVm5TjnKP5ErlhMST-j5ciAq83CtowtUKcTLY=",
  },
  {
    name: "Chair Pose",
    description: "Strengthens thighs and core.",
    image:
      "https://media.istockphoto.com/id/1050888720/photo/yoga-poses-flesh-poses.webp?a=1&b=1&s=612x612&w=0&k=20&c=8q9Yk8P5bZETeyVueVuEKVuOyHkaf_ZRFjC7DVFc1bg=",
  },
  {
    name: "Fish Pose",
    description: "Opens chest and relieves fatigue.",
    image:
      "https://media.istockphoto.com/id/924163524/photo/young-woman-doing-matsyasana-exercise.webp?a=1&b=1&s=612x612&w=0&k=20&c=y9nrW1KNlh6IEhv6wrVxplng0V4wYUgzzbd_CYt2Qcg=",
  },
  {
    name: "Half Lord of the Fishes",
    description: "Improves digestion and spinal twist.",
    image:
      "https://media.istockphoto.com/id/1180509486/photo/beautiful-woman-practicing-yoga-ardha-matsyendrasana-pose.webp?a=1&b=1&s=612x612&w=0&k=20&c=oJH1FmWcA10I7EFrlvSfpjEFOP78Lt_hV-dKwe33uxI=",
  },
];

// Timer Component
function Timer({ duration = 30 }) {
  const [time, setTime] = useState(duration);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval;
    if (isRunning && time > 0) {
      interval = setInterval(() => setTime((prev) => prev - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning, time]);

  const resetTimer = () => {
    setTime(duration);
    setIsRunning(false);
  };

  return (
    <div className="flex items-center gap-2 mt-2">
      <span className="text-lg font-semibold">{time}s</span>
      <button
        onClick={() => setIsRunning(true)}
        className="px-2 py-1 bg-green-500 text-white rounded hover:bg-green-600"
      >
        Start
      </button>
      <button
        onClick={() => setIsRunning(false)}
        className="px-2 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600"
      >
        Pause
      </button>
      <button
        onClick={resetTimer}
        className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
      >
        Reset
      </button>
    </div>
  );
}

// Yoga Section Component
export default function YogaSection() {
  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold text-center mb-6">Yoga Poses</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {yogaPoses.map((pose, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition p-4 flex flex-col items-center text-center"
            style={{ width: "100%", maxWidth: "320px", height: "420px" }} // 👈 Added fixed size
          >
            <img
              src={pose.image}
              alt={pose.name}
              className="rounded-lg w-full h-48 object-cover"
            />
            <h3 className="mt-3 text-xl font-bold">{pose.name}</h3>
            <p className="text-gray-600 text-sm">{pose.description}</p>
            <Timer duration={30} />
          </div>
        ))}
      </div>
    </div>
  );
}
