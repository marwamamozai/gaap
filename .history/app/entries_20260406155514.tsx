import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { ScrollView, Switch, Text, View } from "react-native";

export default function Entries() {
  const [entries, setEntries] = useState<any[]>([]);
  const [locked, setLocked] = useState(false);

  useEffect(() => {
    const loadEntries = async () => {
      const saved = await AsyncStorage.getItem("gaap_entries");
      if (saved) {
        setEntries(JSON.parse(saved));
      }
    };

    loadEntries();
  }, []);

  return (
    <ScrollView style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: "700", marginBottom: 16 }}>
        Past Entries
      </Text>

      {/* 🔒 Privacy Toggle */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 16,
          paddingVertical: 8,
        }}
      >
        <Text style={{ fontWeight: "600" }}>Lock Entries</Text>
        <Switch value={locked} onValueChange={setLocked} />
      </View>

      {entries.length === 0 ? (
        <Text>No entries yet.</Text>
      ) : (
        entries.map((entry) => (
          <View
            key={entry.id}
            style={{
              borderWidth: 1,
              borderColor: "#ddd",
              borderRadius: 12,
              padding: 12,
              marginBottom: 12,
              backgroundColor: "#fafafa",
            }}
          >
            {/* Mood + Mode */}
            <Text style={{ fontWeight: "600" }}>
              {entry.mood} {entry.mode}
            </Text>

            {/* Entry Text (locked or visible) */}
            <Text style={{ marginTop: 8 }}>
              {locked
                ? "🔒 Hidden (Privacy Mode Enabled)"
                : entry.text}
            </Text>

            {/* Optional: Show reflection preview if exists */}
            {!locked && entry.reflection && (
              <View style={{ marginTop: 10 }}>
                <Text style={{ fontWeight: "600" }}>Insight:</Text>
                <Text style={{ fontSize: 13, opacity: 0.7 }}>
                  {entry.reflection.emotionalSummary}
                </Text>
              </View>
            )}
          </View>
        ))
      )}
    </ScrollView>
  );
}