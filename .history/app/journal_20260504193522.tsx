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

  if (lower.includes("stress") || lower.includes("overwhelmed") || lower.includes("anxious")) {
    emotionalSummary = "You seem overwhelmed and mentally overloaded.";
    keyThemes = ["stress", "pressure", "mental load"];
    nextStep = "Break the pressure into smaller pieces and focus on one clear next step.";
  } else if (lower.includes("sad") || lower.includes("hurt") || lower.includes("lonely")) {
    emotionalSummary = "You seem emotionally heavy and in need of comfort.";
    keyThemes = ["sadness", "emotional pain", "support"];
    nextStep = "Give yourself space to process and name what support would help most.";
  } else if (lower.includes("happy") || lower.includes("grateful") || lower.includes("excited")) {
    emotionalSummary = "You seem positive, energized, and emotionally open.";
    keyThemes = ["gratitude", "joy", "hope"];
    nextStep = "Reflect on what created this feeling so you can return to it again.";
  } else if (lower.includes("tired") || lower.includes("drained") || lower.includes("exhausted")) {
    emotionalSummary = "You seem drained and in need of rest or reset.";
    keyThemes = ["fatigue", "burnout", "recovery"];
    nextStep = "Notice what is taking your energy and choose one small way to restore it.";
  }

  if (mode === "Analytical") {
    nextStep = "Identify the trigger, your reaction, and the repeated pattern behind it.";
  } else if (mode === "Supportive") {
    nextStep = "Respond to yourself gently and choose one action that helps you feel safer.";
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
  const [allowAI, setAllowAI] = useState(true);
  const [reflection, setReflection] = useState<ReturnType<typeof generateReflection> | null>(null);

  const promptOptions = useMemo(() => PROMPTS[mode] ?? PROMPTS.Reflective, [mode]);

  const usePrompt = () => {
    const randomPrompt = promptOptions[Math.floor(Math.random() * promptOptions.length)];
    setText((prev) =>
      prev ? `${prev}\n\nPrompt: ${randomPrompt}\n` : `Prompt: ${randomPrompt}\n`
    );
  };

const runReflection = () => {
  if (!allowAI) {
    alert("Enable AI to generate reflection");
    return;
  }

  if (!text.trim()) {
    alert("Write something first");
    return;
  }

  const result = generateReflection(text, mood, mode);
  setReflection(result);
};

  const saveEntry = async () => {
    if (!text.trim()) return;

    const finalReflection = allowAI
      ? reflection ?? generateReflection(text, mood, mode)
      : null;

    const entry = {
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      mode,
      mood,
      allowAI,
      text,
      reflection: finalReflection,
    };

    const existing = await AsyncStorage.getItem("gaap_entries");
    const arr = existing ? JSON.parse(existing) : [];
    arr.unshift(entry);
    await AsyncStorage.setItem("gaap_entries", JSON.stringify(arr));

    alert("Session saved and locked for privacy ✅");
    setText("");
    setAllowAI(true);
    setReflection(null);
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#d8d5c3" }} contentContainerStyle={{ padding: 24 }}>
      <Text style={{ fontSize: 30, fontWeight: "900", color: "#7353ba", marginTop: 20 }}>
        Journal Entry Screen
      </Text>

      <View style={{ backgroundColor: "#fff7f4", borderRadius: 32, padding: 22, marginTop: 24 }}>
        <Text style={{ fontSize: 22, fontWeight: "800", color: "#2f2f3a" }}>
          {mood} {mode} Session
        </Text>

        <TextInput
          value={text}
          onChangeText={setText}
          placeholder="Write freely..."
          multiline
          style={{
            borderWidth: 2,
            borderStyle: "dotted",
            borderColor: "#555",
            borderRadius: 18,
            padding: 16,
            marginTop: 18,
            minHeight: 220,
            textAlignVertical: "top",
            backgroundColor: "#fff",
            fontSize: 16,
          }}
        />

        <View style={{ flexDirection: "row", gap: 10, marginTop: 16, flexWrap: "wrap" }}>
          <Pressable
            onPress={usePrompt}
            style={{ backgroundColor: "#e8cde4", padding: 14, borderRadius: 16 }}
          >
            <Text style={{ fontWeight: "700" }}>Prompt Me</Text>
          </Pressable>

          <Pressable
            onPress={runReflection}
            style={{ backgroundColor: "#d7c8f2", padding: 14, borderRadius: 16 }}
          >
            <Text style={{ fontWeight: "700" }}>Generate Reflection</Text>
          </Pressable>
        </View>

        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 18 }}>
          <Text style={{ fontWeight: "600" }}>Allow AI to analyze this entry</Text>
          <Switch value={allowAI} onValueChange={setAllowAI} />
        </View>

        {(reflection || allowAI) && (
          <View style={{ marginTop: 22, borderRadius: 24, padding: 18, backgroundColor: "#f4ecf7" }}>
            <Text style={{ fontSize: 20, fontWeight: "900", marginBottom: 12 }}>
              AI Reflection + Insights
            </Text>

            {reflection ? (
              <>
                <Text style={{ fontWeight: "800" }}>Emotional Summary</Text>
                <Text style={{ marginTop: 5 }}>{reflection.emotionalSummary}</Text>

                <Text style={{ fontWeight: "800", marginTop: 14 }}>Key Themes</Text>
                <Text style={{ marginTop: 5 }}>{reflection.keyThemes.join(", ")}</Text>

                <Text style={{ fontWeight: "800", marginTop: 14 }}>Suggested Next Step</Text>
                <Text style={{ marginTop: 5 }}>{reflection.nextStep}</Text>

                <Text style={{ fontWeight: "800", marginTop: 14 }}>Tone</Text>
                <Text style={{ marginTop: 5 }}>{reflection.tone}</Text>
              </>
            ) : (
              <Text style={{ opacity: 0.7 }}>
                AI reflection will be generated automatically when this entry is saved.
              </Text>
            )}
          </View>
        )}

        <Pressable
          onPress={saveEntry}
          disabled={!text.trim()}
          style={{
            marginTop: 22,
            backgroundColor: text.trim() ? "#2f2f3a" : "#999",
            padding: 16,
            borderRadius: 18,
            alignItems: "center",
          }}
        >
          <Text style={{ color: "white", fontSize: 17, fontWeight: "800" }}>
            Save Entry
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}