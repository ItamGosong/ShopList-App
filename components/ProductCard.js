import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function ProductCard({ item, isGrid }) {
  const stars = "⭐".repeat(Math.floor(item.rating));

  return (
    <TouchableOpacity
      style={[styles.card, isGrid ? styles.cardGrid : styles.cardList]}
      activeOpacity={0.8}
    >
      <View style={[styles.imageBox, isGrid && styles.imageBoxGrid]}>
        <Text style={styles.image}>{item.image}</Text>
      </View>

      <View style={styles.info}>
        <Text style={styles.category}>{item.category}</Text>
        <Text style={styles.name} numberOfLines={2}>{item.name}</Text>
        <Text style={styles.rating}>{stars} {item.rating}</Text>
        <Text style={styles.price}>
          Rp {item.price.toLocaleString("id-ID")}
        </Text>
      </View>

      <View style={styles.cartBtn}>
        <Text style={styles.cartBtnText}>+ Keranjang</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    marginBottom: 12,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  cardList: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    marginHorizontal: 16,
  },
  cardGrid: {
    flex: 1,
    flexDirection: "column",
    margin: 6,
    padding: 12,
  },
  imageBox: {
    width: 72,
    height: 72,
    borderRadius: 12,
    backgroundColor: "#F5F5F5",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  imageBoxGrid: {
    width: "100%",
    height: 90,
    marginRight: 0,
    marginBottom: 10,
  },
  image: { fontSize: 36 },
  info: { flex: 1 },
  category: {
    fontSize: 10,
    color: "#6366F1",
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 2,
  },
  name: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111111",
    marginBottom: 4,
  },
  rating: {
    fontSize: 11,
    color: "#888888",
    marginBottom: 4,
  },
  price: {
    fontSize: 14,
    fontWeight: "800",
    color: "#111111",
  },
  cartBtn: {
    backgroundColor: "#111111",
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 12,
    alignSelf: "flex-start",
    marginTop: 8,
  },
  cartBtnText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "700",
  },
});