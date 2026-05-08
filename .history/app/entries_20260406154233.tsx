const [locked, setLocked] = useState(false);
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { ScrollView, Text, View } from "react-native";

export default function Entries() {
  const [entries, setEntries] = useState<any[]>([]);

<View style={{
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: 12,
}}>
  <Text style={{ fontWeight: "600" }}>Lock Entries</Text>
  <Switch value={locked} onValueChange={setLocked} />
</View>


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
            }}
          >
            <Text style={{ fontWeight: "600" }}>
              {entry.mood} {entry.mode}
            </Text>
            <Text style={{ marginTop: 8 }}>{entry.text}</Text>
          </View>
        ))
      )}
    </ScrollView>
  );
}
