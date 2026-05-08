import AsyncStorage from "@react-native-async-storage/async-storage";
import { useLocalSearchParams } from "expo-router";
import { useMemo, useState } from "react";
import { Pressable, ScrollView, Switch, Text, TextInput, View } from "react-native";

const PROMPTS: Record<string, string[]> = {
  Reflective: [
    "What made you feel grounded today?",
    "What emotion came up the most today, and why?",
    "What is something you are still processing?",
  ],
  Supportive: [
    "What do you need most right now?",
    "What would you say to a friend feeling this way?",
    "What helped you get through today?",
  ],
  Analytical: [
    "What triggered this feeling?",
    "What pattern do you notice in your reactions?",
    "What happened before this emotion started?",
  ],
};

function generateReflection(text: string, mood: string, mode: string) {
  const lower = text.toLowerCase();

  let emotionalSummary = "You seem thoughtful and self-aware in this entry.";
  let keyThemes = ["reflection", "self-awareness"];
  let nextStep = "Keep journaling and notice what patterns repeat over time.";

  if (
    lower.includes("stress") ||
    lower.includes("overwhelmed") ||
    lower.includes("anxious")
  ) {
    emotionalSummary = "You seem overwhelmed and mentally overloaded.";
    keyThemes = ["stress", "pressure", "mental load"];
    nextStep =
      "Try breaking your current stressors into smaller parts and focus on one thing at a time.";
  } else if (
    lower.includes("sad") ||
    lower.includes("hurt") ||
    lower.includes("lonely")
  ) {
    emotionalSummary = "You seem emotionally heavy and in need of comfort.";
    keyThemes = ["sadness", "emotional pain", "support"];
    nextStep =
      "Give yourself space to process this and identify what support would help most.";
  } else if (
    lower.includes("happy") ||
    lower.includes("grateful") ||
    lower.includes("excited")
  ) {
    emotionalSummary = "You seem positive, energized, and emotionally open.";
    keyThemes = ["gratitude", "joy", "hope"];
    nextStep =
      "Reflect on what contributed to this feeling so you can repeat it.";
  } else if (
    lower.includes("tired") ||
    lower.includes("drained") ||
    lower.includes("exhausted")
  ) {
    emotionalSummary = "You seem drained and in need of rest or reset.";
    keyThemes = ["fatigue", "burnout", "recovery"];
    nextStep =
      "Consider what is depleting your energy and what would help restore it.";
  }

  if (mode === "Analytical") {
    nextStep =
      "Look for the trigger, your reaction, and the pattern connecting them.";
  } else if (mode === "Supportive") {
    nextStep =
      "Try responding to yourself gently and identify one thing that would help you feel safer or calmer.";
  }

  return {
    emotionalSummary,
    keyThemes,
    nextStep,
    mood,
    mode,
    tone:
      mode === "Supportive"
        ? "Gentle and reassuring"
        : mode === "Analytical"
        ? "Logical and structured"
        : "Reflective and introspective",
  };
}

export default function Journal() {
  const params = useLocalSearchParams<{ mode?: string; mood?: string }>();
  const mode = params.mode ?? "Reflective";
  const mood = params.mood ?? "🙂";

  const [text, setText] = useState("");
  const [allowAI, setAllowAI] = useState(false);
  const [reflection, setReflection] = useState<null | {
    emotionalSummary: string;
    keyThemes: string[];
    nextStep: string;
    mood: string;
    mode: string;
    tone: string;
  }>(null);

  const promptOptions = useMemo(
    () => PROMPTS[mode] ?? PROMPTS.Reflective,
    [mode]
  );

  const usePrompt = () => {
    const randomPrompt =
      promptOptions[Math.floor(Math.random() * promptOptions.length)];

    setText((prev) =>
      prev ? `${prev}\n\nPrompt: ${randomPrompt}\n` : `Prompt: ${randomPrompt}\n`
    );
  };

  const runReflection = () => {
    const result = generateReflection(text, mood, mode);
    setReflection(result);
  };

  const saveEntry = async () => {
    const entry = {
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      mode,
      mood,
      allowAI,
      text,
      reflection,
    };

    const existing = await AsyncStorage.getItem("gaap_entries");
    const arr = existing ? JSON.parse(existing) : [];
    arr.unshift(entry);
    await AsyncStorage.setItem("gaap_entries", JSON.stringify(arr));

    alert("Saved ✅");
    setText("");
    setAllowAI(false);
    setReflection(null);
  };

  return (
    <ScrollView style={{ flex: 1, padding: 24 }}>
      <Text style={{ fontSize: 20, fontWeight: "700" }}>
        {mood} {mode} Session
      </Text>

      <TextInput
        value={text}
        onChangeText={setText}
        placeholder="Write freely..."
        multiline
        style={{
          borderWidth: 1,
          borderColor: "#ddd",
          borderRadius: 14,
          padding: 14,
          marginTop: 14,
          minHeight: 220,
          textAlignVertical: "top",
        }}
      />

      <View style={{ flexDirection: "row", gap: 10, marginTop: 14 }}>
        <Pressable
          onPress={usePrompt}
          style={{
            backgroundColor: "#e8d9f2",
            padding: 12,
            borderRadius: 12,
          }}
        >
          <Text>Prompt Me</Text>
        </Pressable>

        <Pressable
          onPress={runReflection}
          style={{
            backgroundColor: "#d9ecff",
            padding: 12,
            borderRadius: 12,
          }}
        >
          <Text>Generate Reflection</Text>
        </Pressable>
      </View>

      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: 14,
          paddingVertical: 8,
        }}
      >
        <Text>Allow AI to analyze this entry</Text>
        <Switch value={allowAI} onValueChange={setAllowAI} />
      </View>

      {reflection && (
        <View
          style={{
            marginTop: 16,
            borderWidth: 1,
            borderColor: "#ddd",
            borderRadius: 14,
            padding: 14,
            backgroundColor: "#fafafa",
          }}
        >
          <Text style={{ fontSize: 18, fontWeight: "700", marginBottom: 8 }}>
            AI Reflection + Insights
          </Text>

          <Text style={{ fontWeight: "600" }}>Emotional Summary</Text>
          <Text style={{ marginTop: 4 }}>{reflection.emotionalSummary}</Text>

          <Text style={{ fontWeight: "600", marginTop: 12 }}>Key Themes</Text>
          <Text style={{ marginTop: 4 }}>{reflection.keyThemes.join(", ")}</Text>

          <Text style={{ fontWeight: "600", marginTop: 12 }}>
            Suggested Next Step
          </Text>
          <Text style={{ marginTop: 4 }}>{reflection.nextStep}</Text>

          <Text style={{ fontWeight: "600", marginTop: 12 }}>Tone</Text>
          <Text style={{ marginTop: 4 }}>{reflection.tone}</Text>
        </View>
      )}

      <Pressable
        onPress={saveEntry}
        style={{
          marginTop: 18,
          backgroundColor: "black",
          padding: 14,
          borderRadius: 12,
          alignItems: "center",
          opacity: text.trim().length ? 1 : 0.5,
        }}
        disabled={!text.trim().length}
      >
        <Text style={{ color: "white", fontSize: 16 }}>Save Entry</Text>
      </Pressable>
    </ScrollView>
  );
}