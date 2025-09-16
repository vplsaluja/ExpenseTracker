import React from 'react';
import { SafeAreaView, ScrollView, Button, View, Text, StyleSheet } from 'react-native';
import AddExpense from './AddExpense';
import ExpenseList from './ExpenseList';
import BackupRestore from './BackupRestore';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import PieChartScreen from './PieChart';


const Stack = createStackNavigator();


function HomeScreen({ navigation }: any) {
    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollStyle}>
                <AddExpense onAdded={() => { /* maybe trigger a refresh */ }} />
                <View style={styles.viewStyle} />
                <BackupRestore />
                <View style={styles.viewStyle} />
                <Button title="View Chart" onPress={() => navigation.navigate('Chart')} />
                <View style={styles.viewStyle} />
                <Text style={styles.textStyle}>Your Expenses</Text>
                <ExpenseList />
            </ScrollView>
        </SafeAreaView>
    );
}


export default function AppNavigator() {
    return (
        <NavigationContainer>
            <Stack.Navigator>
                <Stack.Screen name="Home" component={HomeScreen} />
                <Stack.Screen name="Chart" component={PieChartScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1
    },
    scrollStyle: {
        padding: 12
    },
    viewStyle: {
        height: 18
    },
    textStyle: {
        fontSize: 18,
        fontWeight: '700',
        marginVertical: 8
    }
})