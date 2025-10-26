import { router } from "expo-router";
import { Button, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Home() {
  return (
    <SafeAreaView style={estilos.container}>
      <Button title="Meus Filmes" onPress={() => router.push("/filmes")} />
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
    backgroundColor: "#fff", 
  },
  titulo: {
    fontSize: 24,
    marginBottom: 16,
  },
});
