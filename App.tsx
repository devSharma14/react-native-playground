/*

If the number of items (cards) is less then we can use ScrollView since it loads everything at once in the memory
but if the no is large, use Flatlist, since it loads only those cards which are currently visible in the display

*/

import { useState } from 'react';

import {
  View,
  StyleSheet,
  ScrollView,
  Image,
  Text,
  FlatList,
  TextInput,
  Button,
} from 'react-native';

const App = () => {
  const style = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#dadada',
      paddingVertical: 10,
      paddingHorizontal: 10,
      alignItems: 'center',
      justifyContent: 'center',
      gap: 10,
    },

    // card: {
    //   width: 120,
    //   height: 120,
    //   backgroundColor: '#dadada',
    //   padding: 5,
    //   alignItems: 'center',
    //   justifyContent: 'center',
    // },

    // image: {
    //   width: 50,
    //   height: 50,
    //   borderRadius: 50,
    // },

    text: {
      fontSize: 40,
      fontWeight: 'bold',
    },

    input: {
      padding: 5,
      borderWidth: 2,
      width: 200,
    },
  });

  const [input, setInput] = useState('');
  const [result, setResult] = useState('');

  const handleSubmit = () => {
    setResult(input);
  };

  return (
    <View style={style.container}>
      <Text style={style.text}>User input </Text>
      <TextInput
        style={style.input}
        placeholder="Enter your name"
        value={input}
        onChangeText={text => setInput(text)}
      />
      <Button title="Submit" onPress={handleSubmit} />
      {result ? <Text>Result: {result}</Text> : null}
    </View>
  );
};

export default App;
