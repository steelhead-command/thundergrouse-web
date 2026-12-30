// The Claude Code skills made for Fungi Forage. Each one links to its own folder on GitHub.
// Descriptions follow each skill's own SKILL.md. "draft" = still being tested on the game.

const repo = "https://github.com/steelhead-command/fungi-forage-skills";

export type Skill = { id: string; body: string; note?: string };

export const fungiSkills = {
  title: "Fungi Forage skills",
  lede: "A skill is a written recipe that teaches Claude Code to do one job well. These are the ones Luke made to build this game. They are written for Fungi Forage, so expect to change names and folders for your own project.",
  repo: { label: "All skills on GitHub", href: repo },
  zip: { label: "Download all (zip)", href: `${repo}/archive/refs/heads/main.zip` },
  hrefFor: (id: string) => `${repo}/tree/main/skills/${id}`,
  groups: [
    {
      name: "Planning and learning",
      skills: [
        { id: "fable-game-plan", body: "Writes a plan for a feature or a round of fixes. A critic who has not seen the work scores it out of ten, and it is rewritten until it passes." },
        { id: "game-design", body: "Studies how other games work, turns that into proposals, and has skeptics test each one before anything is built." },
        { id: "grill-session", body: "Makes a question page for a phone, with pictures, Yes and No buttons and a box to dictate into. The answers copy out in one tap." },
        { id: "field-intake", body: "Takes photos and videos from the forest, writes down what each shows and what it may be used for, and passes it to the right skill.", note: "Draft" },
        { id: "skill-teacher", body: "Runs after a job. It tests the old recipe against one small change with a blind judge, then keeps the change or undoes it." },
      ],
    },
    {
      name: "Mushrooms",
      skills: [
        { id: "fungi-species-profile", body: "Collects the cap, gills, stem and colours of one species, with a source behind every number." },
        { id: "fungi-mushroom-builder", body: "Turns that profile into a 3D mushroom for the phone, then measures the model against the real thing." },
        { id: "break-line", body: "Splits a mushroom into the part that comes away in your hand and the torn piece left behind, with a natural tear." },
        { id: "find-placement", body: "Puts mushrooms where they really grow: moss, litter, stumps, logs or the foot of the right tree." },
        { id: "splat-forest", body: "Trains a 3D capture (a Gaussian splat) from many rendered views, for looking at one specimen up close." },
      ],
    },
    {
      name: "Forests",
      skills: [
        { id: "new-forest", body: "The place to start. The order of work for a new forest, from the first fact to the testers, with the points where a person must look.", note: "Draft" },
        { id: "forest-floor-facts", body: "Finds what lies on a real forest floor: which trees, what falls from them, true sizes and how much per square metre.", note: "Draft" },
        { id: "forest-floor-build", body: "Builds that floor from modelled needles, twigs, cones, bark and leaves, laid in heaps the way they fall.", note: "Draft" },
        { id: "forest-floor-check", body: "Has someone who did not build the floor judge it. It must first catch three floors spoiled on purpose.", note: "Draft" },
        { id: "forest-dressing", body: "Adds varied trees, logs, ferns and streams, so a place invites a search and hides things fairly." },
        { id: "forest-light", body: "Finds colours the game would throw away, and holds a picture from the game against the Blender original.", note: "Draft" },
        { id: "ground-shadows", body: "Measures whether logs, rocks and trunks sit on the ground, then paints the soft shade that stops them floating.", note: "Draft" },
        { id: "forest-ambience", body: "Makes wind, bird and creek loops with no audible join, at one set loudness." },
        { id: "blender-to-phone", body: "Turns a heavy Blender forest into one an iPhone can run: fewer triangles, plant cards and baked light." },
        { id: "fungi-forest-stand", body: "Builds one forest scene in Blender from photos and a tree kit.", note: "Older method" },
      ],
    },
    {
      name: "How it plays and looks",
      skills: [
        { id: "pick-feel", body: "The full recipe for the pull. One tension number drives the stretch, shake, sound and buzz until the mushroom pops free." },
        { id: "realitykit-world", body: "Builds a 3D place you can look around in on an iPhone with Apple's RealityKit, and tests it by touch." },
        { id: "ui-style", body: "The colours, type and paper-and-wood look of every screen, with the checks a new screen must pass." },
      ],
    },
    {
      name: "Testing",
      skills: [
        { id: "fungi-game-check", body: "Builds, tests, photographs and installs the game with one command each, and answers with a short pass or fail." },
        { id: "fungi-playthrough", body: "Plays each stage of the game like a player, with pictures and timings at every step." },
        { id: "fungi-bug-hunt", body: "Looks for bugs with tests, random play and rapid taps, then writes a plain list. It never fixes anything." },
        { id: "fungi-bug-fix", body: "Fixes one bug. It writes a test that fails first, finds the cause, and makes the smallest change that works." },
        { id: "phone-perf", body: "Measures speed, stutter, loading time and memory on a real iPhone, in the same report each time." },
        { id: "phone-records", body: "Reads the crash and memory records off an iPhone and lays out what happened as a timeline." },
      ],
    },
  ] satisfies { name: string; skills: Skill[] }[],
} as const;
