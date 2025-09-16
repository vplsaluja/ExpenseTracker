import React, { useMemo } from 'react';
import { View, Text, Dimensions } from 'react-native';
import { PieChart } from 'react-native-chart-kit';
import { Expense } from '../db/database';



const ChartsScreen = ({ expenses }: { expenses: Expense[] }) => {
    const byCategory = useMemo(() => {
        const map = new Map<string, number>();
        expenses.forEach(e => map.set(e.category, (map.get(e.category) || 0) + e.amount));
        return Array.from(map.entries()).map(([name, value]) => ({ name, value }));
    }, [expenses]);


    const screenWidth = Dimensions.get('window').width;
    const chartData = byCategory.map((c, idx) => ({
        name: c.name,
        population: c.value,
        color: undefined,
        legendFontColor: '#7F7F7F',
        legendFontSize: 12
    }));


    return (
        <View style={{ padding: 12 }}>
            <Text style={{ fontSize: 18, fontWeight: '700', marginBottom: 8 }}>Expenses by Category</Text>
            {chartData.length === 0 ? <Text>No data</Text> : (
                <PieChart
                    data={chartData}
                    width={screenWidth - 24}
                    height={220}
                    accessor="population"
                    backgroundColor="transparent"
                    paddingLeft="15"
                    absolute
                />
            )}
        </View>
    );
}

export default ChartsScreen;