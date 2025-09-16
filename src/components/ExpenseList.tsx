import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, RefreshControl } from 'react-native';
import { getExpenses } from '../db/database';


const ExpenseList = () => {
    const [data, setData] = useState<any[]>([]);
    const [refreshing, setRefreshing] = useState(false);


    async function load() {
        setRefreshing(true);
        const ex = await getExpenses();
        setData(ex);
        setRefreshing(false);
    }


    useEffect(() => { load(); }, []);


    return (
        <FlatList
            data={data}
            keyExtractor={(item) => String(item.id)}
            refreshControl={<RefreshControl refreshing={refreshing} onRefresh={load} />}
            renderItem={({ item }) => (
                <View style={styles.row}>
                    <View>
                        <Text style={styles.amount}>₹{item.amount}</Text>
                        <Text>{item.category} - {new Date(item.date).toLocaleString()}</Text>
                    </View>
                    {item.note ? <Text style={styles.note}>{item.note}</Text> : null}
                </View>
            )}
        />
    );
}

export default ExpenseList;

const styles = StyleSheet.create({
    row: {
        padding: 12,
        borderBottomWidth: 1,
        borderColor: '#eee'
    },
    amount: {
        fontWeight: '700',
        fontSize: 16
    },
    note: {
        marginTop: 6,
        color: '#555'
    }
});
