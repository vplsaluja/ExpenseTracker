import React, { useEffect, useState } from 'react';
import { View, Text, Dimensions } from 'react-native';
import { PieChart } from 'react-native-chart-kit';
import { getExpensesByCategory } from '../db/database';

const PieChartScreen = () => {
  const [data, setData] = useState<any[]>([]);


  async function load() {
    const cat = await getExpensesByCategory();
    // transform to chart-kit format: [{name, population, color, legendFontColor, legendFontSize}]
    const colors = ['#FF6384', '#36A2EB', '#FFCE56', '#8BC34A', '#9C27B0', '#607D8B'];
    const d = cat.map((c, i) => ({ name: c.category, population: Number(c.total), color: colors[i % colors.length], legendFontColor: '#333', legendFontSize: 12 }));
    setData(d);
  }


  useEffect(() => { load(); }, []);


  const screenWidth = Dimensions.get('window').width;


  if (data.length === 0) return (<View style={{ padding: 16 }}><Text>No expenses yet</Text></View>);

  return (
    <View>
      <PieChart
        data={data}
        width={screenWidth}
        height={220}
        chartConfig={{
          backgroundGradientFrom: '#fff',
          backgroundGradientTo: '#fff',
          decimalPlaces: 2,
          color: (opacity = 1) => `rgba(0,0,0, ${opacity})`
        }}
        accessor="population"
        backgroundColor="transparent"
        paddingLeft="15"
        absolute
      />
    </View>
  );
}

export default PieChartScreen;