import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { ScrollView, Text, View } from "react-native";

type Entry = {
  id: string;
  createdAt: string;
  mode: string;
  mood: string;
  text: string;
  reflection?: {
    emotionalSummary: string;
    keyThemes: string[];
    nextStep: string;
  } | null;
};

const COLORS = {
  background: "#d6d4c4",
  card: "#f7ebe8",
  accent: "#8a6fb4",
  soft: "#e6dcf5",
};

function getMoodStats(entries: Entry[]) {
  const counts: Record<string, number> = {};
  entries.forEach((e) => {
    counts[e.mood] = (counts[e.mood] || 0) + 1;
  });
  return counts;
}

function getThemeStats(entries: Entry[]) {
  const counts: Record<string, number> = {};
  entries.forEach((e) => {
    e.reflection?.keyThemes?.forEach((t) => {
      counts[t] = (counts[t] || 0) + 1;
    });
  });
  return counts;
}

function generateInsights(entries: Entry[]) {
  if (!entries.length) {
    return ["Start journaling to unlock insights."];
  }

  const moods = getMoodStats(entries);
  const themes = getThemeStats(entries);

  const topMood = Object.entries(moods).sort((a, b) => b[1] - a[1])[0]?.[0];
  const topTheme = Object.entries(themes).sort((a, b) => b[1] - a[1])[0]?.[0];

  const insights: string[] = [];

  insights.push(`You’ve created ${entries.length} entries — building strong self-awareness.`);

  if (topMood) {
    insights.push(`Your most frequent emotional state is ${topMood}.`);
  }

  if (topTheme) {
    insights.push(`Recurring theme: ${topTheme}, suggesting a pattern worth exploring.`);
  }

  if (entries.length >= 5) {
    insights.push("You are building a consistent reflection habit — this improves emotional clarity over time.");
  }

  if (entries.length >= 10) {
    insights.push("You now have enough data to identify deeper emotional patterns and triggers.");
  }

  return insights;
}

export default function Dashboard() {
  const [entries, setEntries] = useState<Entry[]>([]);

  useFocusEffect(
    useCallback(() => {
      const load = async () => {
        const saved = await AsyncStorage.getItem("gaap_entries");
        setEntries(saved ? JSON.parse(saved) : []);
      };
      load();
    }, [])
  );

  const moods = getMoodStats(entries);
  const themes = getThemeStats(entries);
  const insights = generateInsights(entries);

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: COLORS.background }}
      contentContainerStyle={{ padding: 24 }}
    >
      <Text style={{ fontSize: 32, fontWeight: "900", color: COLORS.accent }}>
        Home Dashboard
      </Text>

      {/* 🔥 HERO CARD */}
      <View style={{ backgroundColor: COLORS.card, borderRadius: 30, padding: 22, marginTop: 20 }}>
        <Text style={{ fontSize: 22, fontWeight: "900" }}>
          Your Reflection Summary
        </Text>

        <Text style={{ marginTop: 12 }}>
          Total Entries: {entries.length}
        </Text>

        <Text style={{ marginTop: 6 }}>
          Emotional Awareness Score: {entries.length * 10}%
        </Text>
      </View>

      {/* 🔥 MOOD ANALYSIS */}
      <View style={{ backgroundColor: COLORS.soft, borderRadius: 24, padding: 20, marginTop: 20 }}>
        <Text style={{ fontWeight: "900" }}>Mood Analysis</Text>

        {Object.entries(moods).map(([mood, count]) => (
          <Text key={mood} style={{ marginTop: 6 }}>
            {mood} → {count}
          </Text>
        ))}
      </View>

      {/* 🔥 THEMES */}
      <View style={{ backgroundColor: COLORS.card, borderRadius: 24, padding: 20, marginTop: 20 }}>
        <Text style={{ fontWeight: "900" }}>Behavior Patterns</Text>

        {Object.entries(themes).length === 0 ? (
          <Text style={{ marginTop: 8 }}>No patterns yet.</Text>
        ) : (
          Object.entries(themes)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 4)
            .map(([theme, count]) => (
              <Text key={theme} style={{ marginTop: 6 }}>
                {theme} ({count})
              </Text>
            ))
        )}
      </View>

      {/* 🔥 INTELLIGENT INSIGHT PANEL */}
      <View style={{ backgroundColor: COLORS.soft, borderRadius: 24, padding: 20, marginTop: 20 }}>
        <Text style={{ fontWeight: "900", fontSize: 18 }}>
          AI Insight Panel
        </Text>

        {insights.map((insight, i) => (
          <Text key={i} style={{ marginTop: 8 }}>
            • {insight}
          </Text>
        ))}
      </View>
    </ScrollView>
  );
}