import { useEffect, useState } from "react";
import { Alert, Button, FlatList, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { db, initDb } from "../data/db";

initDb();

function carregarFilmes() {
  return db.getAllSync("SELECT * FROM filmes ORDER BY id DESC");
}

function inserirFilme(titulo, genero, ano) {
  db.runSync("INSERT INTO filmes (titulo, genero, ano) VALUES (?, ?, ?)", [titulo, genero || null, ano || null]);
}

function excluirFilme(id) {
  db.runSync("DELETE FROM filmes WHERE id = ?", [id]);
}

function atualizarFilme(id, titulo, genero, ano) {
  db.runSync("UPDATE filmes SET titulo = ?, genero = ?, ano = ? WHERE id = ?", [titulo, genero || null, ano || null, id]);
}

export default function Filmes() {
  const [titulo, setTitulo] = useState("");
  const [genero, setGenero] = useState("");
  const [ano, setAno] = useState("");
  const [filmes, setPeliculas] = useState([]);
  const [editandoId, setEditandoId] = useState(null);

  useEffect(() => {
    carregar();
  }, []);

  function carregar() {
    const items = carregarFilmes();
    setPeliculas(items);
  }

  function limparCampos() {
    setTitulo("");
    setGenero("");
    setAno("");
    setEditandoId(null);
  }

  function salvar() {
    const tituloTrim = titulo.trim();
    if (!tituloTrim) {
      Alert.alert("Erro", "O campo título é obrigatório.");
      return;
    }
    const anoNum = parseInt(ano);
    const anoVal = isNaN(anoNum) ? null : anoNum;

    if (editandoId === null) {
      inserirFilme(tituloTrim, genero.trim() || null, anoVal);
    } else {
      atualizarFilme(editandoId, tituloTrim, genero.trim() || null, anoVal);
    }
    limparCampos();
    carregar();
  }

  function editar(item) {
    setEditandoId(item.id);
    setTitulo(item.titulo || "");
    setGenero(item.genero || "");
    setAno(item.ano ? String(item.ano) : "");
  }

  function excluirConfirmar(id) {
    Alert.alert(
      "Confirmar",
      "Deseja realmente excluir este filme?",
      [
        { text: "Cancelar", style: "cancel" },
        { text: "Excluir", style: "destructive", onPress: () => { excluirFilme(id); carregar(); } },
      ]
    );
  }

  function renderItem({ item }) {
    return (
      <View style={estilos.item}>
        <View style={{ flex: 1 }}>
          <Text style={estilos.itemTitulo}>{item.titulo}</Text>
          <Text>{item.genero || "-"} • {item.ano || "-"}</Text>
        </View>
        <View style={estilos.botoesLinha}>
          <Button title="Editar" onPress={() => editar(item)} />
          <Button title="Excluir" color="#cc0000" onPress={() => excluirConfirmar(item.id)} />
        </View>
      </View>
    );
  }

  return (
    <SafeAreaView style={estilos.container}>
      <Text style={estilos.titulo}>Meus Filmes</Text>

      <View style={estilos.form}>
        <Text>Título *</Text>
        <TextInput value={titulo} onChangeText={setTitulo} style={estilos.input} placeholder="Ex: Clube da Luta" />

        <Text>Gênero</Text>
        <TextInput value={genero} onChangeText={setGenero} style={estilos.input} placeholder="Ex: Drama" />

        <Text>Ano</Text>
        <TextInput value={ano} onChangeText={setAno} style={estilos.input} placeholder="Ex: 1999" keyboardType="numeric" />

        <Button title={editandoId === null ? "Salvar" : "Salvar alterações"} onPress={salvar} />
        {editandoId !== null && <Button title="Cancelar edição" color="#575757ff" onPress={limparCampos} />}
      </View>

      <FlatList
        data={filmes}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 40 }}
      />
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 16, 
    backgroundColor: "#fff", 
  },
  titulo: { 
    fontSize: 22, 
    fontWeight: "bold", 
    marginBottom: 12 
  },
  form: { 
    marginBottom: 16, 
    gap: 8 
  },
  input: { 
    borderWidth: 1, 
    borderColor: "#ccc", 
    padding: 8, 
    borderRadius: 6, 
    marginBottom: 8 
  },
  item: { 
    flexDirection: "row", 
    alignItems: "center", 
    padding: 8, 
    borderBottomWidth: 1, 
    borderBottomColor: "#eee" 
  },
  itemTitulo: { 
    fontSize: 16, 
    fontWeight: "600" 
  },
  botoesLinha: { 
    flexDirection: "row", 
    gap: 8 
  }
});
