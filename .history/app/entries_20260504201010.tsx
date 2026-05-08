import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { ScrollView, Switch, Text, View } from "react-native";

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

export default function Entries() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [locked, setLocked] = useState(false);

  useFocusEffect(
    useCallback(() => {
      const load = async () => {
        const saved = await AsyncStorage.getItem("gaap_entries");
        setEntries(saved ? JSON.parse(saved) : []);
      };
      load();
    }, [])
  );

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: COLORS.background }}
      contentContainerStyle={{ padding: 24 }}
    >
      <Text style={{ fontSize: 30, fontWeight: "900", color: COLORS.accent }}>
        Your Journal Timeline
      </Text>

      {/* 🔒 PRIVACY */}
      <View
        style={{
          backgroundColor: COLORS.card,
          borderRadius: 20,
          padding: 16,
          marginTop: 16,
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Text style={{ fontWeight: "800" }}>Privacy Mode</Text>
        <Switch value={locked} onValueChange={setLocked} />
      </View>

      {entries.length === 0 ? (
        <View
          style={{
            backgroundColor: COLORS.card,
            borderRadius: 20,
            padding: 20,
            marginTop: 20,
          }}
        >
          <Text>No entries yet. Start journaling.</Text>
        </View>
      ) : (
        entries.map((entry, index) => (
          <View
            key={entry.id}
            style={{
              backgroundColor: COLORS.card,
              borderRadius: 24,
              padding: 18,
              marginTop: 18,
            }}
          >
            {/* HEADER */}
            <Text style={{ fontSize: 18, fontWeight: "900" }}>
              Entry #{entries.length - index}
            </Text>

            <Text style={{ marginTop: 4, opacity: 0.6 }}>
              {new Date(entry.createdAt).toLocaleString()}
            </Text>

            <Text style={{ marginTop: 6 }}>
              {entry.mood} {entry.mode}
            </Text>

            {/* TEXT */}
            <Text style={{ marginTop: 12, lineHeight: 22 }}>
              {locked
                ? "🔒 Entry hidden for privacy"
                : entry.text}
            </Text>

            {/* 🔥 AI PANEL */}
            {!locked && entry.reflection && (
              <View
                style={{
                  marginTop: 16,
                  backgroundColor: COLORS.soft,
                  borderRadius: 18,
                  padding: 14,
                }}
              >
                <Text style={{ fontWeight: "900" }}>
                  AI Reflection
                </Text>

                <Text style={{ marginTop: 6 }}>
                  {entry.reflection.emotionalSummary}
                </Text>

                <Text style={{ marginTop: 8 }}>
                  Themes: {entry.reflection.keyThemes.join(", ")}
                </Text>

                <Text style={{ marginTop: 8 }}>
                  Next Step: {entry.reflection.nextStep}
                </Text>
              </View>
            )}
          </View>
        ))
      )}
    </ScrollView>
  );
}