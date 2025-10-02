import { View, Text, Button, StyleSheet, FlatList, TextInput, TouchableOpacity } from "react-native";
import { useState, useEffect } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabaseSync('treino.db');
db.execSync(`
  PRAGMA journal_mode = WAL;
  CREATE TABLE IF NOT EXISTS treinos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    atividade TEXT NOT NULL,
    duracao REAL NOT NULL,
    categoria TEXT NOT NULL
  );
`);

function getTreinos() {
  return db.getAllSync('SELECT * FROM treinos ORDER BY id DESC'); 
}

function insertTreinos(atividade, duracao, categoria) {
  db.runSync('INSERT INTO treinos (atividade, duracao, categoria) VALUES (?, ?, ?)', [atividade, duracao, categoria]);
}

function deleteTreinos(id) {
  db.runSync('DELETE FROM treinos WHERE id = ?', [id]);
}

function deleteAllTreinos() {
  db.runSync('DELETE FROM treinos');
}

export default function sqlite() {
  const [atividade, setAtividade] = useState("");
  const [duracao, setDuracao] = useState("");
  const [categoria, setCategoria] = useState("");
  const [treinos, setTreinos] = useState([]);

  function carregarTreinos() {
    const data = getTreinos();
    setTreinos(data);
  }

  function salvarTreinos() {
    const desc = atividade.trim();
    const val = parseFloat(duracao);
    const cat = categoria.trim();

    if (!desc || isNaN(val) || val <= 0 || !cat) {
      return;
    }

    insertTreinos(desc, val, cat);
    setAtividade("");
    setDuracao("");
    setCategoria("");
    carregarTreinos(); 
  }

  function excluirTreinos(id) {
    deleteTreinos(id);
    carregarTreinos();
  }

  function limparTudo() {
    deleteAllTreinos();
    carregarTreinos();
  }

  useEffect(() => {
    carregarTreinos();
  }, []);

  return (
    <SafeAreaView style={estilos.container}>
      <Text style={estilos.titulo}>Treinos</Text>

      <View style={estilos.linhaEntrada}>
        <TextInput
          value={atividade}
          onChangeText={setAtividade}
          placeholder="Atividade"
          style={estilos.campoTexto}
        />
        <TextInput
          value={duracao}
          onChangeText={setDuracao}
          placeholder="Duração"
          keyboardType="numeric"
          style={estilos.campoTexto}
        />
        <TextInput
          value={categoria}
          onChangeText={setCategoria}
          placeholder="Categoria"
          style={estilos.campoTexto}
        />
        <Button title="Salvar" onPress={salvarTreinos} />
      </View>

      <View style={estilos.botoesAcao}>
        <Button title="Carregar treinos" onPress={carregarTreinos} />
        <Button title="Apagar todas" onPress={limparTudo} color="red" />
      </View>

      <FlatList
        data={treinos}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={estilos.itemLinha}>
            <Text> {item.atividade} - {item.duracao} - {item.categoria}</Text>
            <TouchableOpacity onPress={() => excluirTreinos(item.id)}>
              <Text style={estilos.botaoExcluir}>X</Text>
            </TouchableOpacity>
          </View>
        )}
      />
   

      <View style={estilos.rodape}>
        <Button title="Voltar" onPress={() => router.back()} />
        <Button title="Início" onPress={() => router.replace("/")} />
      </View>
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 16 
  },
  titulo: { 
    fontSize: 18, 
    fontWeight: "600", 
    marginBottom: 8 
  },
  linhaEntrada: { 
    flex: 1,
    alignItems: "center", 
    marginBottom: 8, 
    gap: 8 
  },
  campoTexto: { 
    borderWidth: 1, 
    borderColor: "#ccc", 
    borderRadius: 8, 
    paddingHorizontal: 12, 
    height: 60, 
    width: 300 
  },
  botoesAcao: { 
    flexDirection: "row", 
    justifyContent: "space-between", 
    marginVertical: 10 
  },
  itemLinha: { 
    flexDirection: "row", 
    justifyContent: "space-between", 
    alignItems: "center", 
    paddingVertical: 6 
  },
  textoItem: { 
    fontSize: 16 
  },
  botaoExcluir: { 
    color: "red", 
    fontWeight: "bold", 
    fontSize: 25, 
    marginLeft: 10 
  },
  total: { 
    fontSize: 18, 
    fontWeight: "bold", 
    marginTop: 10 
  },
  rodape: { 
    flexDirection: "row", 
    justifyContent: "space-between", 
    marginTop: 20 
  }
});
