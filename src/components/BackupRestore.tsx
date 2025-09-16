import React, { useState } from 'react';
import { View, Button, Alert } from 'react-native';
import RNFS from 'react-native-fs';
import { getExpenses, importExpenses } from '../db/database';


const BACKUP_FILENAME = 'expenses_backup.json';


export default function BackupRestore() {
    const [isBusy, setBusy] = useState(false);


    async function backup() {
        try {
            setBusy(true);
            const ex = await getExpenses();
            const path = RNFS.DocumentDirectoryPath + '/' + BACKUP_FILENAME;
            await RNFS.writeFile(path, JSON.stringify(ex), 'utf8');
            Alert.alert('Backup saved', `Saved to ${path}`);
        } catch (e) {
            Alert.alert('Backup failed', String(e));
        } finally { setBusy(false); }
    }

    async function restore() {
        try {
            setBusy(true);
            const path = RNFS.DocumentDirectoryPath + '/' + BACKUP_FILENAME;
            const exists = await RNFS.exists(path);
            if (!exists) return Alert.alert('No backup found', `Expected at ${path}`);
            const content = await RNFS.readFile(path, 'utf8');
            const parsed = JSON.parse(content);
            // Optionally: prompt user to confirm wiping DB first. Here we simply import.
            await importExpenses(parsed.map((p: any) => ({ amount: p.amount, category: p.category, note: p.note, date: p.date })));
            Alert.alert('Restore complete');
        } catch (e) {
            Alert.alert('Restore failed', String(e));
        } finally { setBusy(false); }
    }


    return (
        <View style={{ padding: 12 }}>
            <Button title="Backup to file" onPress={backup} disabled={isBusy} />
            <View style={{ height: 8 }} />
            <Button title="Restore from file" onPress={restore} disabled={isBusy} />
        </View>
    );
}