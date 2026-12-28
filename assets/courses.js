/* ============================================================
   CORE LEARNING: SHOULDER SHORT COURSES
   Single source of truth for every course in this repo.
   The home page builds itself from this file.

   Every course belongs to ONE track:
     track: "sport"    organised by a sport or movement (what the athlete does)
     track: "injury"   organised by a specific injury   (what is injured)

   Each short course is a stand-alone product with its own courseId (id),
   the same pattern as the ai-ethics series: internally a ONE-module course.

   status: "development"  shows "Coming soon". Delete the line to open a course.
   first: true            shows the course as the large lead card in its track.
   priceRands / ceus      stay null until confirmed. Nothing is shown while null.
   ============================================================ */

export const TRACKS = {
  sport: {
    title: "Courses by sport or movement",
    intro: "Start here when you know what the athlete does. Each course follows one sport or movement: the loads it puts through the shoulder, the injuries that follow, and the way back to it."
  },
  injury: {
    title: "Courses by specific injury",
    intro: "Start here when you know what is injured. Each course follows one diagnosis from the first assessment to discharge, whatever the patient's sport."
  }
};

export const COURSES = [
  /* ---------- SPORT OR MOVEMENT ---------- */
  {
    id: "throwingshoulder", track: "sport", first: true, status: "development",
    title: "The Throwing Shoulder",
    desc: "For every athlete who throws: cricket, baseball, water polo and other throwing sports. How the throw loads the shoulder, what goes wrong, and how to take a thrower from first assessment back to full-speed throwing.",
    priceRands: null, ceus: null
  },
  {
    id: "swimmersshoulder", track: "sport", status: "development",
    title: "The Swimmer's Shoulder",
    desc: "Shoulder pain in swimmers, from stroke and training load to a graded return to the pool.",
    priceRands: null, ceus: null
  },
  {
    id: "crossfitshoulder", track: "sport", status: "development",
    title: "The CrossFit Shoulder",
    desc: "Kipping, overhead and high-repetition work, and how to keep athletes training while they recover.",
    priceRands: null, ceus: null
  },
  {
    id: "liftersshoulder", track: "sport", status: "development",
    title: "The Lifter's Shoulder",
    desc: "Pressing and overhead lifting: finding the painful lift, adjusting it, and building back to heavy loads.",
    priceRands: null, ceus: null
  },
  {
    id: "pullupshoulder", track: "sport", status: "development",
    title: "Pull-Ups and the Shoulder",
    desc: "Hanging and vertical pulling: what the movement asks of the shoulder and how to rebuild it step by step.",
    priceRands: null, ceus: null
  },
  {
    id: "climbersshoulder", track: "sport", status: "development",
    title: "The Climber's Shoulder",
    desc: "Reaching, locking off and catching swings: assessing and rehabilitating shoulders that work overhead.",
    priceRands: null, ceus: null
  },

  /* ---------- SPECIFIC INJURY ---------- */
  {
    id: "shoulderimpingement", track: "injury", status: "development",
    title: "Shoulder Impingement",
    desc: "Also described as subacromial pain or rotator cuff related shoulder pain. Making sense of the labels, the tests and the treatment options.",
    priceRands: null, ceus: null
  },
  {
    id: "rotatorcuff", track: "injury", status: "development",
    title: "Rotator Cuff Strains and Tears",
    desc: "From a mild strain to a full-thickness tear: diagnosis, when to refer, and loading programmes for each stage.",
    priceRands: null, ceus: null
  },
  {
    id: "labraltears", track: "injury", status: "development",
    title: "Labral Tears",
    desc: "SLAP and other labral injuries: clinical tests, imaging, and rehabilitation with or without surgery.",
    priceRands: null, ceus: null
  }
];

export const isOpen = c => c.status !== "development";
export const byTrack = t => COURSES.filter(c => c.track === t);
export const courseById = id => COURSES.find(c => c.id === id) || null;
