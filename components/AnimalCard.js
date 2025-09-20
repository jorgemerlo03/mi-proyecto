import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";

export default function AnimalCard() {
  return (
    <View style={styles.card}>
      <Image source={require("../assets/tiger.jpg")} style={styles.image} />
      <Text style={styles.title}>Tigre de Bengala</Text>
      <Text style={styles.caption}>Felino con franjas negras y pelaje anaranjado.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: "#111827", borderRadius: 16, padding: 12, marginBottom: 16 },
  image: { width: "100%", height: 180, borderRadius: 12 },
  title: { color: "#fbbf24", fontSize: 18, fontWeight: "700", marginTop: 8 },
  caption: { color: "#cbd5e1", marginTop: 4, lineHeight: 20 },
});
