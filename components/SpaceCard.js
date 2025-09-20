import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";

export default function SpaceCard() {
  return (
    <View style={styles.card}>
      <Image source={require("../assets/milkyway.jpg")} style={styles.image} />
      <Text style={styles.title}>Vía Láctea</Text>
      <Text style={styles.caption}>Nuestra galaxia vista desde un cielo oscuro.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: "#111827", borderRadius: 16, padding: 12, marginBottom: 16, elevation: 4 },
  image: { width: "100%", height: 180, borderRadius: 12 },
  title: { color: "#a78bfa", fontSize: 18, fontWeight: "700", marginTop: 8 },
  caption: { color: "#d1d5db", marginTop: 4, letterSpacing: 0.3 },
});
