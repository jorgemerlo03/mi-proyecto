// App.js
import React from "react";
import { ScrollView, Text, StatusBar, StyleSheet } from "react-native";

// Importa tus componentes
import AnimalCard from "./components/AnimalCard";
import CityCard   from "./components/CityCard";
import SpaceCard  from "./components/SpaceCard";

export default function App() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <StatusBar barStyle="light-content" />
      <Text style={styles.header}>Galería</Text>

      {/* Componentes con su propia imagen y estilos */}
      <AnimalCard />
      <CityCard />
      <SpaceCard />

      <Text style={styles.footer}>Hecho por Jorge Merlo 2025</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: "#0f172a" },
  container: { padding: 16, paddingBottom: 48 },
  header: {
    color: "#e5e7eb",
    fontSize: 20,
    fontWeight: "800",
    textAlign: "center",
    marginVertical: 16,
  },
  footer: { color: "#94a3b8", textAlign: "center", marginTop: 12 },
});
