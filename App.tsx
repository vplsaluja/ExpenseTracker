import React from 'react';
import { SafeAreaView, ScrollView, Button, View, Text } from 'react-native';
import AddExpense from './src/components/AddExpense';
import ExpenseList from './src/components/ExpenseList';
import BackupRestore from './src/components/BackupRestore';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import PieChartScreen from './src/components/PieChart';


const Stack = createStackNavigator();


function HomeScreen({ navigation }: any) {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ padding: 12 }}>
        <AddExpense onAdded={() => { /* maybe trigger a refresh */ }} />
        <View style={{ height: 16 }} />
        <BackupRestore />
        <View style={{ height: 16 }} />
        <Button title="View Chart" onPress={() => navigation.navigate('Chart')} />
        <View style={{ height: 16 }} />
        <Text style={{ fontSize: 18, fontWeight: '700', marginVertical: 8 }}>Your Expenses</Text>
        <ExpenseList />
      </ScrollView>
    </SafeAreaView>
  );
}


export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Chart" component={PieChartScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}