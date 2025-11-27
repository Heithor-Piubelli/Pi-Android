import { View, Text, StyleSheet, FlatList } from "react-native";
import React from "react";
import { ProdutosI } from "@/src/models/types/produtos";
import ProductItem from "../produtoItem";
import { BASE_URL } from "@/src/config/api";
// import produtosApi from "@/src/produtosApi/produtosApi";

export default function ProductList() {
  const [produtosApi, setProdutosApi] = React.useState<ProdutosI[]>([]);

  React.useEffect(() => {
    // Função que faz a requisição à API
    const fetchData = async () => {
      fetch(`${BASE_URL}/produtos`)
        .then((response) => response.json())
        .then((json) => console.log(json));
    };

    fetchData();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Produtos Web</Text>
      <FlatList
        data={produtosApi}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id_produtos}
        renderItem={({ item }) =>
          item.categoria == 2 ? (
            <ProductItem
              id_produtos={item.id_produtos}
              plano={item.plano}
              descricao={item.descricao}
              quantidade={item.quantidade}
              preco={item.preco}
              categoria={item.categoria}
            />
          ) : null
        }
      />

      <Text style={styles.title}>Produtos VPS</Text>
      <FlatList
        data={produtosApi}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id_produtos}
        renderItem={(item) =>
          item.item.categoria == 1 ? (
            <ProductItem
              id_produtos={item.item.id_produtos} //coloquei item.item.id_produtos pq estava dando erro pq é um objeto dentro de outro
              plano={item.item.plano}
              descricao={item.item.descricao}
              quantidade={item.item.quantidade}
              preco={item.item.preco}
              categoria={item.item.categoria}
            />
          ) : null
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    position: "absolute",
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
    marginVertical: 10,
    marginTop: 0,
  },
});
