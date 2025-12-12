import {
  // Text,
  View,
  // Image,
  StyleSheet,
  // Button,
  // Alert,
  ScrollView,
} from 'react-native';

/* wrap k sath alignItems work ni krta, u have to use: alignContent */

const App = () => {
  const style = StyleSheet.create({
    container: {
      flex: 1,
      // justifyContent: 'center',
      // alignItems: 'center',
      // width: '100%',
      // height: '100%',
      backgroundColor: 'black',
      gap: 20,
      padding: 10
    },

    text: {
      color: 'white',
      fontWeight: '600',
      fontSize: 30,
    },

    image: {
      height: 250,
      width: 250,
    },

    box1: {
      backgroundColor: 'orange',
      // flex: 1,
      height: 80,
      width: 80,
    },

    box2: {
      backgroundColor: 'skyblue',
      // flex: 1,
      height: 80,
      width: 80,
    },

    box3: {
      backgroundColor: 'green',
      // flex: 1,
      height: 80,
      width: 80,
    },
  });

  return (
    <ScrollView
      style={style.container}
      // contentContainerStyle={{ gap: 20 }}
      horizontal
    >
      {/* <Text style={style.text}>Day one!</Text>
      <Image style={style.image} source={require('./assets/images/temp.jpg')} />
      <Button
        title="Press me"
        color="#f194ff"
        onPress={() => Alert.alert('Button has been pressed successfully')}
      /> */}

      <View style={style.box1} />
      <View style={style.box2} />
      <View style={style.box3} />
      <View style={style.box1} />
      <View style={style.box2} />
      <View style={style.box3} />
      <View style={style.box1} />
      <View style={style.box2} />
      <View style={style.box3} />
      <View style={style.box1} />
      <View style={style.box2} />
      <View style={style.box3} />
    </ScrollView>
  );
};

export default App;
