import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { addExpense } from '../db/database';


const categories = ['Food', 'Transport', 'Shopping', 'Bills', 'Entertainment', 'Other'];


const AddExpense = ({ onAdded }: { onAdded?: () => void }) => {
    const [amount, setAmount] = useState('');
    const [category, setCategory] = useState(categories[0]);
    const [note, setNote] = useState('');


    async function save() {
        const amt = Number(amount);
        if (!amt || amt <= 0) return Alert.alert('Invalid amount');
        try {
            await addExpense(amt, category, note, new Date().toISOString());
            setAmount('');
            setNote('');
            onAdded && onAdded();
        } catch (e) {
            Alert.alert('Error saving expense', String(e));
        }
    }


    return (
        <View style={styles.container}>
            <Text style={styles.label}>Amount</Text>
            <TextInput keyboardType="numeric" value={amount} onChangeText={setAmount} style={styles.input} placeholder="e.g. 250" />


            <Text style={styles.label}>Category</Text>
            {categories.map((c) => (
                <Button key={c} title={c} onPress={() => setCategory(c)} color={category === c ? undefined : undefined} />
            ))}


            <Text style={styles.label}>Note (optional)</Text>
            <TextInput value={note} onChangeText={setNote} style={styles.input} placeholder="Dinner at..." />


            <Button title="Add Expense" onPress={save} />
        </View>
    );
}

export default AddExpense;


const styles = StyleSheet.create({
    container: {
        padding: 16
    },
    label: {
        fontWeight: '600',
        marginVertical: 8
    },
    input: {
        borderWidth: 1,
        borderColor: '#ddd',
        padding: 8,
        borderRadius: 6
    }
});