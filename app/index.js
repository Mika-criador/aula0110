import { useState } from "react";
import { View, Text, Button } from "react-native";
import { Link } from "expo-router";

export default function Home() {

  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center", gap: 12 }}>
      <Text style={{ fontSize: 18 }}>Registro de Treinos</Text>
      <Link href="/treino" asChild>
        <Button title="TREINOS" />
      </Link>
    </View>
  );
}