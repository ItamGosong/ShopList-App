import { useCallback, useState } from "react";
import {
  FlatList,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import ProductCard from "./components/ProductCard";
import { CATEGORIES, PRODUCTS } from "./data/products";

const SORT_OPTIONS = ["Default", "Harga Terendah", "Harga Tertinggi", "Rating Tertinggi"];

export default function App() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [isGrid, setIsGrid] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [activeSort, setActiveSort] = useState("Default");
  const [data, setData] = useState(PRODUCTS);

  const filteredData = data
    .filter((p) => {
      const matchCategory = activeCategory === "Semua" || p.category === activeCategory;
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
      return matchCategory && matchSearch;
    })
    .sort((a, b) => {
      if (activeSort === "Harga Terendah") return a.price - b.price;
      if (activeSort === "Harga Tertinggi") return b.price - a.price;
      if (activeSort === "Rating Tertinggi") return b.rating - a.rating;
      return 0;
    });

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setData([...PRODUCTS]);
      setSearch("");
      setActiveCategory("Semua");
      setActiveSort("Default");
      setRefreshing(false);
    }, 1200);
  }, []);

  const ListHeader = (
    <View>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>SUHANA 👜</Text>
          <Text style={styles.headerSub}>{filteredData.length} produk ditemukan</Text>
        </View>
        <TouchableOpacity style={styles.toggleBtn} onPress={() => setIsGrid((v) => !v)}>
          <Text style={styles.toggleBtnText}>{isGrid ? "☰ List" : "⊞ Grid"}</Text>
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchWrap}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Cari produk..."
          placeholderTextColor="#BBBBBB"
          value={search}
          onChangeText={setSearch}
        />
        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch("")}>
            <Text style={styles.clearBtn}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Category Filter - pakai ScrollView horizontal */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipRow}
      >
        {CATEGORIES.map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[styles.chip, activeCategory === cat && styles.chipActive]}
            onPress={() => setActiveCategory(cat)}
          >
            <Text style={[styles.chipText, activeCategory === cat && styles.chipTextActive]}>
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Sort - pakai ScrollView horizontal */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.sortRow}
      >
        {SORT_OPTIONS.map((s) => (
          <TouchableOpacity
            key={s}
            style={[styles.sortChip, activeSort === s && styles.sortChipActive]}
            onPress={() => setActiveSort(s)}
          >
            <Text style={[styles.sortChipText, activeSort === s && styles.sortChipTextActive]}>
              {s}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );

  const EmptyState = (
    <View style={styles.emptyWrap}>
      <Text style={styles.emptyEmoji}>🔍</Text>
      <Text style={styles.emptyTitle}>Produk Tidak Ditemukan</Text>
      <Text style={styles.emptyHint}>Coba kata kunci lain atau ubah filter kategori</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F5F5F5" />
      <FlatList
        data={filteredData}
        key={isGrid ? "grid" : "list"}
        keyExtractor={(item) => item.id}
        numColumns={isGrid ? 2 : 1}
        renderItem={({ item }) => (
          <ProductCard item={item} isGrid={isGrid} />
        )}
        ListHeaderComponent={ListHeader}
        ListEmptyComponent={EmptyState}
        contentContainerStyle={[
          styles.listContent,
          isGrid && styles.listContentGrid,
        ]}
        onRefresh={onRefresh}
        refreshing={refreshing}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F5F5F5" },
  listContent: { paddingBottom: 32, paddingTop: 8 },
  listContentGrid: { paddingHorizontal: 10 },

  // Header
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 52,
    paddingBottom: 16,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#EEEEEE",
  },
  headerTitle: { fontSize: 22, fontWeight: "900", color: "#111111" },
  headerSub: { fontSize: 12, color: "#AAAAAA", marginTop: 2 },
  toggleBtn: {
    backgroundColor: "#111111",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  },
  toggleBtnText: { color: "#FFFFFF", fontWeight: "700", fontSize: 13 },

  // Search
  searchWrap: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    marginHorizontal: 16,
    marginTop: 14,
    marginBottom: 10,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1.5,
    borderColor: "#EEEEEE",
  },
  searchIcon: { fontSize: 16, marginRight: 8 },
  searchInput: { flex: 1, fontSize: 14, color: "#111111" },
  clearBtn: { fontSize: 14, color: "#AAAAAA", paddingLeft: 8 },

  // Category chips
  chipRow: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingRight: 24,
    gap: 8,
    marginBottom: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 99,
    backgroundColor: "#FFFFFF",
    borderWidth: 1.5,
    borderColor: "#EEEEEE",
  },
  chipActive: { backgroundColor: "#111111", borderColor: "#111111" },
  chipText: { fontSize: 12, fontWeight: "700", color: "#888888" },
  chipTextActive: { color: "#FFFFFF" },

  // Sort chips
  sortRow: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingRight: 24,
    gap: 6,
    marginBottom: 14,
  },
  sortChip: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 99,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#EEEEEE",
  },
  sortChipActive: { backgroundColor: "#6366F1", borderColor: "#6366F1" },
  sortChipText: { fontSize: 11, color: "#888888", fontWeight: "600" },
  sortChipTextActive: { color: "#FFFFFF" },

  // Empty
  emptyWrap: { alignItems: "center", paddingTop: 60, paddingHorizontal: 32 },
  emptyEmoji: { fontSize: 56, marginBottom: 16 },
  emptyTitle: { fontSize: 18, fontWeight: "800", color: "#111111", marginBottom: 8 },
  emptyHint: { fontSize: 13, color: "#AAAAAA", textAlign: "center" },
});