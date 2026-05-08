import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

const COLORS = {
  background: "#d6d4c4",
  card: "#f7ebe8",
  primary: "#8a6fb4",
  secondary: "#f2b7bd",
  tertiary: "#e6dcf5",
  textDark: "#2f2f3a",
};

export default function Home() {
  const router = useRouter();

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: COLORS.background,
        padding: 24,
        justifyContent: "center",
      }}
    >
      {/* HEADER */}
      <Text
        style={{
          fontSize: 40,
          fontWeight: "900",
          color: COLORS.primary,
        }}
      >
        GAAP
      </Text>

      <Text
        style={{
          marginTop: 6,
          fontSize: 16,
          color: "#555",
        }}
      >
        Your elevated reflection system.
      </Text>

      {/* CARD CONTAINER */}
      <View
        style={{
          backgroundColor: COLORS.card,
          borderRadius: 30,
          padding: 20,
          marginTop: 30,
        }}
      >
        {/* NEW JOURNAL */}
        <Pressable
          onPress={() => router.push("/mood")}
          style={{
            backgroundColor: COLORS.primary,
            padding: 16,
            borderRadius: 20,
            alignItems: "center",
          }}
        >
          <Text
            style={{
              color: "white",
              fontSize: 16,
              fontWeight: "800",
            }}
          >
            New Journal Entry
          </Text>
        </Pressable>

        {/* ENTRIES */}
        <Pressable
          onPress={() => router.push("/entries")}
          style={{
            marginTop: 14,
            backgroundColor: COLORS.secondary,
            padding: 16,
            borderRadius: 20,
            alignItems: "center",
          }}
        >
          <Text
            style={{
              fontSize: 16,
              fontWeight: "700",
              color: COLORS.textDark,
            }}
          >
            View Entries
          </Text>
        </Pressable>

        {/* DASHBOARD */}
        <Pressable
          onPress={() => router.push("/dashboard")}
          style={{
            marginTop: 14,
            backgroundColor: COLORS.tertiary,
            padding: 16,
            borderRadius: 20,
            alignItems: "center",
          }}
        >
          <Text
            style={{
              fontSize: 16,
              fontWeight: "700",
              color: COLORS.textDark,
            }}
          >
            View Dashboard
          </Text>
        </Pressable>
      </View>
    </View>
  );
}