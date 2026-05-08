import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

export default function Home() {
  const router = useRouter();

  return (
    <View
      style={{
        flex: 1,
        padding: 24,
        justifyContent: "center",
        backgroundColor: "#f9f7fb",
      }}
    >
      <Text style={{ fontSize: 36, fontWeight: "700", color: "#1a1a1a" }}>
        GAAP
      </Text>

      <Text
        style={{
          marginTop: 8,
          fontSize: 16,
          opacity: 0.6,
          color: "#333",
        }}
      >
        Your elevated safe space.
      </Text>

      {/* New Journal Entry */}
      <Pressable
        onPress={() => router.push("/mood")}
        style={{
          marginTop: 30,
          backgroundColor: "#6a5acd",
          padding: 16,
          borderRadius: 14,
          alignItems: "center",
        }}
      >
        <Text style={{ color: "white", fontSize: 16, fontWeight: "600" }}>
          New Journal Entry
        </Text>
      </Pressable>

      {/* View Entries */}
      <Pressable
        onPress={() => router.push("/entries")}
        style={{
          marginTop: 12,
          backgroundColor: "#e5e5e5",
          padding: 16,
          borderRadius: 14,
          alignItems: "center",
        }}
      >
        <Text style={{ fontSize: 16, fontWeight: "500", color: "#333" }}>
          View Entries
        </Text>
      </Pressable>

      {/* View Dashboard */}
      <Pressable
        onPress={() => router.push("/dashboard")}
        style={{
          marginTop: 12,
          backgroundColor: "#dcd6f7",
          padding: 16,
          borderRadius: 14,
          alignItems: "center",
        }}
      >
        <Text style={{ fontSize: 16, fontWeight: "500", color: "#333" }}>
          View Dashboard
        </Text>
      </Pressable>
    </View>
  );
}