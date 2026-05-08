import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { ScrollView, Text, View } from "react-native";

type Entry = {
  id: string;
  createdAt: string;
  mode: string;
  mood: string;
  allowAI: boolean;
  text: string;
  reflection?: {
    emotionalSummary: string;
    keyThemes: string[];
    nextStep: string;
    tone?: string;
  } | null;
};

function extractThemes(entries: Entry[]) {
  const counts: Record<string, number> = {};

  entries.forEach((entry) => {
    if (entry.reflection?.keyThemes) {
      entry.reflection.keyThemes.forEach((theme) => {
        counts[theme] = (counts[theme] || 0) + 1;
      });
    }
  });

  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);
}

function moodCounts(entries: Entry[]) {
  const counts: Record<string, number> = {};

  entries.forEach((entry) => {
    counts[entry.mood] = (counts[entry.mood] || 0) + 1;
  });

  return counts;
}

function calculateStreak(entries: Entry[]) {
  if (!entries.length) return 0;

  const uniqueDays = new Set(
    entries.map((entry) => new Date(entry.createdAt).toDateString())
  );

  const sortedDays = Array.from(uniqueDays)
    .map((d) => new Date(d))
    .sort((a, b) => b.getTime() - a.getTime());

  let streak = 1;

  for (let i = 0; i < sortedDays.length - 1; i++) {
    const current = sortedDays[i].getTime();
    const next = sortedDays[i + 1].getTime();
    const diffDays = Math.round((current - next) / (1000 * 60 * 60 * 24));

    if (diffDays === 1) streak++;
    else break;
  }

  return streak;
}

export default function Dashboard() {
  const [entries, setEntries] = useState<Entry[]>([]);

  const loadEntries = async () => {
    const saved = await AsyncStorage.getItem("gaap_entries");
    const parsed = saved ? JSON.parse(saved) : [];
    setEntries(parsed);
  };

  useFocusEffect(
    useCallback(() => {
      loadEntries();
    }, [])
  );

  const themes = extractThemes(entries);
  const moods = moodCounts(entries);
  const streak = calculateStreak(entries);

  const mostFrequentMood =
    Object.entries(moods).sort((a, b) => b[1] - a[1])[0]?.[0] || "N/A";

  const topTheme = themes[0]?.[0] || "N/A";

  return (
    <ScrollView style={{ flex: 1, padding: 24 }}>
      <Text style={{ fontSize: 26, fontWeight: "700", marginBottom: 16 }}>
        Dashboard
      </Text>

      <View
        style={{
          borderWidth: 1,
          borderColor: "#ddd",
          borderRadius: 12,
          padding: 14,
          marginBottom: 14,
        }}
      >
        <Text style={{ fontWeight: "700" }}>Total Entries</Text>
        <Text style={{ marginTop: 6 }}>{entries.length}</Text>
      </View>

      <View
        style={{
          borderWidth: 1,
          borderColor: "#ddd",
          borderRadius: 12,
          padding: 14,
          marginBottom: 14,
        }}
      >
        <Text style={{ fontWeight: "700" }}>Journaling Streak</Text>
        <Text style={{ marginTop: 6 }}>{streak} day(s)</Text>
      </View>

      <View
        style={{
          borderWidth: 1,
          borderColor: "#ddd",
          borderRadius: 12,
          padding: 14,
          marginBottom: 14,
          backgroundColor: "#f8f8f8",
        }}
      >
        <Text style={{ fontWeight: "700" }}>Insight Summary</Text>

        <Text style={{ marginTop: 8 }}>
          You’ve written {entries.length} entries so far.
        </Text>

        <Text style={{ marginTop: 6 }}>
          Most frequent mood: {mostFrequentMood}
        </Text>

        <Text style={{ marginTop: 6 }}>
          Top theme: {topTheme}
        </Text>
      </View>

      <View
        style={{
          borderWidth: 1,
          borderColor: "#ddd",
          borderRadius: 12,
          padding: 14,
          marginBottom: 14,
        }}
      >
        <Text style={{ fontWeight: "700" }}>Mood Counts</Text>
        {Object.keys(moods).length === 0 ? (
          <Text style={{ marginTop: 6 }}>No mood data yet.</Text>
        ) : (
          Object.entries(moods).map(([mood, count]) => (
            <Text key={mood} style={{ marginTop: 6 }}>
              {mood}: {count}
            </Text>
          ))
        )}
      </View>

      <View
        style={{
          borderWidth: 1,
          borderColor: "#ddd",
          borderRadius: 12,
          padding: 14,
          marginBottom: 14,
        }}
      >
        <Text style={{ fontWeight: "700" }}>Common Themes</Text>
        {themes.length === 0 ? (
          <Text style={{ marginTop: 6 }}>No themes yet.</Text>
        ) : (
          themes.map(([theme, count]) => (
            <Text key={theme} style={{ marginTop: 6 }}>
              {theme}: {count}
            </Text>
          ))
        )}
      </View>
    </ScrollView>
  );
}