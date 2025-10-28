import { ImageBackground,Pressable,StyleSheet, Text } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import coffee1 from '../assets/images/coffees/coffee1.jpg'
import { Link } from 'expo-router';

export default function HomeScreen() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <ImageBackground source={coffee1} style={styles.bgImage}>
          <Text style={styles.title}>Coffee Shop</Text>
          <Link href={'Menu'} asChild>
          <Pressable style={styles.button}>
            <Text style={styles.text}>Our Menu</Text>
          </Pressable>    
          </Link>
          <Link href={'Contact'}asChild>
          <Pressable style={styles.button}>
             <Text style={styles.text}>Contact Us</Text>
          </Pressable>  
          </Link>
        </ImageBackground>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor: '#201f1fff'
  },
  title:{
    width:'100%',
    fontSize: 42,
    fontWeight:'bold',
    textAlign:'center',
    color:'white',
    backgroundColor:'rgba(0,0,0,0.5)',
    marginBottom:120 
  },
 bgImage:{
  flex:1,
  justifyContent:'center',
  alignItems:'center',
 },
 text:{
  color:'white'
 },
  button:{
    height:40,
    borderRadius:10,
    backgroundColor:'rgba(0,0,0,0.75)',
    justifyContent:'center',
    alignItems:'center',
    fontWeight:'bold',
    color:'white',
    padding:10,
    marginBottom:10,
    width:150,
   
  }                 
});
