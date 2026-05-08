import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

export default function Home() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, padding: 24, justifyContent: "center" }}>
      <Text style={{ fontSize: 34, fontWeight: "700" }}>GAAP</Text>

      <Text style={{ marginTop: 8, fontSize: 16, opacity: 0.7 }}>
        Your elevated safe space.
      </Text>

      <Pressable
        onPress={() => router.push("/mood")}
        style={{
          marginTop: 24,
          backgroundColor: "black",
          padding: 14,
          borderRadius: 12,
          alignItems: "center",
        }}
      >
        <Text style={{ color: "white", fontSize: 16 }}>New Journal Entry</Text>
      </Pressable>

      <Pressable
        onPress={() => router.push("/entries")}
        style={{
          marginTop: 12,
          backgroundColor: "#ddd",
          padding: 14,
          borderRadius: 12,
          alignItems: "center",
        }}
      >
        <Text style={{ fontSize: 16 }}>View Entries</Text>
      </Pressable>

      <Pressable
        onPress={() => router.push("/dashboard")}
        style={{
          marginTop: 12,
          backgroundColor: "#e8d9f2",
          padding: 14,
          borderRadius: 12,
          alignItems: "center",
        }}
      >
        <Text style={{ fontSize: 16 }}>View Dashboard</Text>
      </Pressable>
    </View>
  );
}