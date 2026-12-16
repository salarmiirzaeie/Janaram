#!/usr/bin/env node
/**
 * One-off export of the content that used to be served by the janaram-next API, so the app can
 * ship it inside the bundle (see content/*.json).
 *
 *   npm i --no-save mongodb
 *   MONGODB_URI="mongodb+srv://..." node scripts/export-content.js
 *
 * It only READS from the database. It writes:
 *   content/meditations.json   all meditations / sleep sounds / stories / nature sounds
 *   content/breathings.json    breathing exercises
 *   content/tests.json         psychological tests (questions + interpretation ranges)
 *
 * Everything is exported as free content (the Pro tier no longer exists). File and image paths are
 * kept exactly as stored in the database (e.g. "/meditations/abc.mp3"); upload those files to the host
 * configured in constants/audio.ts (AUDIO_BASE_URL) under the same paths.
 *
 * NOTE: this overwrites content/meditations.json, which currently holds the 49 bundled items taken
 * from the old local JSON files. Run it only if you want the live catalogue instead.
 */
const fs = require("fs");
const path = require("path");
const { MongoClient } = require("mongodb");

const DB_NAME = process.env.MONGODB_DB || "janaram-db";
const out = (name, data) => {
  const file = path.join(__dirname, "..", "content", name);
  fs.writeFileSync(file, JSON.stringify(data, null, 2) + "\n");
  console.log(`wrote ${data.length} items to content/${name}`);
};

(async () => {
  if (!process.env.MONGODB_URI) {
    console.error("Set MONGODB_URI first.");
    process.exit(1);
  }
  const client = new MongoClient(process.env.MONGODB_URI);
  await client.connect();
  const db = client.db(DB_NAME);

  const meditations = await db.collection("meditations").find({}).sort({ createdAt: -1 }).toArray();
  out(
    "meditations.json",
    meditations.map((m) => ({
      id: m._id.toString(),
      title: m.title,
      type: m.type === "sleep music" ? "sleep-music" : m.type,
      file: m.fileUrl || m.url,
      image: m.imageUrl,
      description: m.description || "",
      duration: m.duration,
      isSuggested: !!m.isSuggested,
    }))
  );

  const breathings = await db.collection("breathing").find({}).sort({ createdAt: -1 }).toArray();
  out(
    "breathings.json",
    breathings.map((b) => ({
      id: b._id.toString(),
      title: b.title,
      type: b.type,
      file: b.url,
      image: b.imageUrl,
      description: b.description || "",
      duration: b.duration,
      exhaleDuration: b.exhaleDuration || 5000,
      inhaleDuration: b.inhaleDuration || 5000,
      holdDuration: b.holdDuration || 5000,
    }))
  );

  const tests = await db.collection("tests").find({}, { projection: { _id: 0, taken_count: 0 } }).toArray();
  out("tests.json", tests);

  await client.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
