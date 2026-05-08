import AsyncStorage from "@react-native-async-storage/async-storage";
import { useLocalSearchParams } from "expo-router";
import { useMemo, useState } from "react";
import { Pressable, ScrollView, Switch, Text, TextInput, View } from "react-native";

const COLORS = {
  background: "#d6d4c4",      // sage
  card: "#f7ebe8",            // soft pink
  accent: "#8a6fb4",          // muted purple
  softPurple: "#e6dcf5",
  textDark: "#2f2f3a",
  button: "#e9cdd1",
};


const PROMPTS: Record<string, string[]> = {
  Reflective: [
    "What emotion stayed with you the longest today?",
    "What thought keeps returning?",
    "What felt different today?",
    "What are you avoiding?",
    "What made you feel most like yourself?",
    "What moment stuck with you?",
    "What are you still processing?",
  ],
  Supportive: [
    "What do you need right now?",
    "What would comfort you?",
    "What are you being too hard on yourself about?",
    "What would help you feel safe?",
    "What is one gentle step you can take?",
    "What can you release today?",
  ],
  Analytical: [
    "What triggered this feeling?",
    "What pattern do you notice?",
    "What happened before this emotion?",
    "Is this fact or assumption?",
    "What belief is driving this?",
    "What is the root cause?",
  ],
};



function generateReflection(text: string, mood: string, mode: string) {
  const lower = text.toLowerCase();

  let emotionalSummary = "You seem thoughtful and self-aware.";
  let keyThemes = ["reflection"];
  let nextStep = "Keep journaling and track patterns.";

  if (lower.includes("stress") || lower.includes("overwhelmed")) {
    emotionalSummary = "You seem overwhelmed.";
    keyThemes = ["stress", "pressure"];
    nextStep = "Break things into smaller steps.";
  } else if (lower.includes("sad") || lower.includes("hurt")) {
    emotionalSummary = "You seem emotionally heavy.";
    keyThemes = ["sadness"];
    nextStep = "Give yourself space and support.";
  } else if (lower.includes("happy") || lower.includes("grateful")) {
    emotionalSummary = "You seem positive and open.";
    keyThemes = ["gratitude", "joy"];
    nextStep = "Reflect on what caused this.";
  }

  return {
    emotionalSummary,
    keyThemes,
    nextStep,
    mood,
    mode,
    tone: mode,
  };
}

export default function Journal() {
  const params = useLocalSearchParams<{ mode?: string; mood?: string }>();
  const mode = params.mode ?? "Reflective";
  const mood = params.mood ?? "🙂";

  const [text, setText] = useState("");
  const [allowAI, setAllowAI] = useState(true);
  const [reflection, setReflection] = useState<any>(null);

  const promptOptions = useMemo(() => PROMPTS[mode] ?? PROMPTS.Reflective, [mode]);

  const usePrompt = () => {
    const randomPrompt =
      promptOptions[Math.floor(Math.random() * promptOptions.length)];
    setText(`Prompt: ${randomPrompt}\n\n`);
  };

  const runReflection = () => {
    if (!allowAI) return;
    if (!text.trim()) return;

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

    alert("Session saved & locked 🔒");

    setText("");
    setReflection(null);
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: COLORS.background }} contentContainerStyle={{ padding: 24 }}>
      
      <Text style={{ fontSize: 30, fontWeight: "900", color: COLORS.accent }}>
        Journal Entry Screen
      </Text>

      <View style={{ backgroundColor: COLORS.accent, borderRadius: 30, padding: 20, marginTop: 20 }}>

        <Text style={{ fontSize: 20, fontWeight: "800" }}>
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
            borderRadius: 20,
            padding: 16,
            marginTop: 16,
            minHeight: 200,
            backgroundColor: "#fff",
          }}
        />

        <View style={{ flexDirection: "row", gap: 10, marginTop: 16 }}>
          <Pressable onPress={usePrompt} style={{ backgroundColor: COLORS.button, padding: 12, borderRadius: 12 }}>
            <Text>Prompt Me</Text>
          </Pressable>

          <Pressable onPress={runReflection} style={{ backgroundColor: "#d7c8f2", padding: 12, borderRadius: 12 }}>
            <Text>Generate Reflection</Text>
          </Pressable>
        </View>

        <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 16 }}>
          <Text>Allow AI</Text>
          <Switch value={allowAI} onValueChange={setAllowAI} />
        </View>

        {/* 🔥 AI PANEL */}
        {allowAI && (
          <View style={{ marginTop: 20, backgroundColor: COLORS.softPurple, borderRadius: 20, padding: 16 }}>
            <Text style={{ fontSize: 18, fontWeight: "900" }}>
              AI Reflection + Insights
            </Text>

            {reflection ? (
              <>
                <Text style={{ marginTop: 8 }}>{reflection.emotionalSummary}</Text>
                <Text style={{ marginTop: 8 }}>
                  Themes: {reflection.keyThemes.join(", ")}
                </Text>
                <Text style={{ marginTop: 8 }}>
                  Next: {reflection.nextStep}
                </Text>
              </>
            ) : (
              <Text style={{ marginTop: 8, opacity: 0.6 }}>
                AI will generate insights automatically when you save.
              </Text>
            )}
          </View>
        )}

        {/* 🔥 INSIGHT PANEL (NEW — MATCHES SLIDES) */}
        <View style={{ marginTop: 20, backgroundColor: "#fff", borderRadius: 20, padding: 16 }}>
          <Text style={{ fontWeight: "900" }}>Insight Panel</Text>

          <Text style={{ marginTop: 8 }}>• Weekly mood preview</Text>
          <Text>• Journaling streak</Text>
          <Text>• Common themes</Text>
        </View>

        <Pressable
          onPress={saveEntry}
          style={{
            marginTop: 20,
            backgroundColor: "#2f2f3a",
            padding: 14,
            borderRadius: 12,
            alignItems: "center",
          }}
        >
          <Text style={{ color: "white" }}>Save Entry</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}