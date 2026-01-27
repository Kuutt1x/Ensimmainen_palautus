import React, { useState } from "react";
import { View, Text, TextInput, Pressable, StyleSheet, FlatList } from "react-native";
export default function Ostoslista() {
    const [itemText, setItemText] = useState("");
    const [items, setItems] = useState([]);
    const addItem = () => {
        const trimmed = itemText.trim();
        if (!trimmed) return;
        setItems((prev) => [
            ...prev,
            { id: String(Date.now() + Math.random()), text: trimmed },
        ]);
        setItemText("");
    };
    const clearList = () => {
        setItems([]);
    };
    return (
        <View style={styles.container}>
            <TextInput
                style={styles.input}
                value={itemText}
                onChangeText={setItemText}
            />
            <View style={styles.row}>
                <Pressable style={[styles.btn, { marginRight: 12 }]} onPress={addItem}>
                    <Text style={styles.btnText}>ADD</Text>
                </Pressable>

                <Pressable style={styles.btn} onPress={clearList}>
                    <Text style={styles.btnText}>CLEAR</Text>
                </Pressable>
            </View>
            <Text style={styles.title}>Shopping List</Text>
            <FlatList
                style={styles.list}
                contentContainerStyle={styles.listContent}
                data={items}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => <Text style={styles.item}>{item.text}</Text>}
            />
        </View>
    );
}
const styles = StyleSheet.create({
    container: { alignItems: "center", padding: 16 },
    input: { width: 220, borderWidth: 1, borderColor: "#999", paddingHorizontal: 10, paddingVertical: 8,},
    row: { flexDirection: "row", marginTop: 14 },
    btn: { backgroundColor: "#0080ff", paddingHorizontal: 16, paddingVertical: 10, borderRadius: 4,},
    btnText: { color: "white", fontWeight: "700" },
    title: { marginTop: 18, fontSize: 20, fontWeight: "700", color: "#083b94" },
    list: { marginTop: 2, width: 220 },
    listContent: { alignItems: "center" },
    item: { fontSize: 18, paddingVertical: 3 },
});

