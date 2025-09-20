import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";

export default function CityCard() {
  return (
    <View style={styles.card}>
      <Image source={require("../assets/city.jpg")} style={styles.image} />
      <Text style={styles.title}>Ciudad Nocturna</Text>
      <Text style={styles.caption}>Rascacielos iluminados y ritmo urbano.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#0b1220",
    borderRadius: 16,
    padding: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#1f2937",
  },
  image: { width: "100%", height: 180, borderRadius: 12 },
  title: { color: "#38bdf8", fontSize: 18, fontWeight: "700", marginTop: 8 },
  caption: { color: "#9ca3af", marginTop: 4, fontStyle: "italic" },
});
