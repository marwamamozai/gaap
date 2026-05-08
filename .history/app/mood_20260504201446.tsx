import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";

const MODES = ["Reflective", "Supportive", "Analytical"];
const MOODS = ["😊", "🙂", "😪", "😔", "🤬", "🫠", "🤔"];

const COLORS = {
  background: "#d6d4c4",
  card: "#f7ebe8",
  accent: "#8a6fb4",
  soft: "#e6dcf5",
  text: "#2f2f3a",
};

export default function MoodMode() {
  const router = useRouter();
  const [mode, setMode] = useState("Reflective");
  const [mood, setMood] = useState("🙂");

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.background, padding: 24 }}>
      
      {/* HEADER */}
      <Text style={{ fontSize: 32, fontWeight: "900", color: COLORS.accent, marginTop: 40 }}>
        Check In
      </Text>

      <Text style={{ marginTop: 6, color: "#555" }}>
        Select how you want to reflect today
      </Text>

      {/* CARD */}
      <View
        style={{
          backgroundColor: COLORS.card,
          borderRadius: 30,
          padding: 24,
          marginTop: 28,
        }}
      >
        {/* MODE SECTION */}
        <Text style={{ fontSize: 18, fontWeight: "800", color: COLORS.text }}>
          AI Reflection Mode
        </Text>

        <View
          style={{
            flexDirection: "row",
            gap: 10,
            marginTop: 14,
            flexWrap: "wrap",
          }}
        >
          {MODES.map((m) => (
            <Pressable
              key={m}
              onPress={() => setMode(m)}
              style={{
                paddingVertical: 12,
                paddingHorizontal: 16,
                borderRadius: 20,
                backgroundColor: mode === m ? COLORS.accent : "#e8cde4",
                alignItems: "center",
              }}
            >
              <Text
                style={{
                  color: mode === m ? "white" : COLORS.text,
                  fontWeight: "800",
                }}
              >
                {m}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* MOOD SECTION */}
        <Text style={{ fontSize: 18, fontWeight: "800", marginTop: 26, color: COLORS.text }}>
          How are you feeling?
        </Text>

        <View
          style={{
            flexDirection: "row",
            gap: 12,
            marginTop: 16,
            flexWrap: "wrap",
          }}
        >
          {MOODS.map((x) => (
            <Pressable
              key={x}
              onPress={() => setMood(x)}
              style={{
                width: 56,
                height: 56,
                borderRadius: 18,
                borderWidth: mood === x ? 2 : 1,
                borderColor: mood === x ? COLORS.accent : "#ddd",
                backgroundColor: mood === x ? COLORS.soft : "white",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text style={{ fontSize: 24 }}>{x}</Text>
            </Pressable>
          ))}
        </View>

        {/* CONTINUE BUTTON */}
        <Pressable
          onPress={() =>
            router.push({
              pathname: "/journal",
              params: { mode, mood },
            })
          }
          style={{
            marginTop: 32,
            backgroundColor: COLORS.accent,
            padding: 16,
            borderRadius: 20,
            alignItems: "center",
          }}
        >
          <Text style={{ color: "white", fontSize: 16, fontWeight: "900" }}>
            Continue
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
