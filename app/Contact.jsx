import { View, Text, ScrollView, StyleSheet, Platform, useColorScheme, FlatList, Pressable, Alert, Linking } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import {Colors} from '../constants/theme'
import { Image } from 'expo-image'
import coffee2 from '../assets/images/coffees/coffee2.jpg'
import Entypo from '@expo/vector-icons/Entypo';
import Foundation from '@expo/vector-icons/Foundation';



export default function Contact() {
    const colorScheme = useColorScheme();
    const theme=colorScheme=='dark'? Colors.dark : Colors.light

    const Container=Platform.OS=='web' ? ScrollView : SafeAreaView  
    const shopAddress='6000 Kecskemét , Nyíri út 57'
    const emailContact='teszt@kkando.hu'

  const handleCall = () => {
    const phoneNumber = '+36305551234';
    Linking.openURL(`tel:${phoneNumber}`).catch(() =>
    Alert.alert('Error', 'Could not open the phone app.')
    );
  };

  const handleMap = () => {
    const address = encodeURIComponent(shopAddress);
    const url = Platform.select({
      ios: `maps:0,0?q=${address}`,
      android: `geo:0,0?q=${address}`,
      default: `https://www.google.com/maps/search/?api=1&query=${address}`,
    });
    Linking.openURL(url).catch(() =>
      Alert.alert('Error', 'Could not open maps.')
    );
  };

  const handleEmail = () => {
    Linking.openURL(`mailto:${emailContact}?subject=Coffee%20Shop%20Inquiry`).catch(() =>
      Alert.alert('Error', 'Could not open the email app.')
    );
  };

    return (
    <Container style={[styles.container,{backgroundColor:theme.background}]}>
       <Image source={coffee2}  style={styles.image}
                            contentFit="cover"
                            transition={1000}/>
        <View style={styles.overlay}>
          <Text style={[styles.text,{color:theme.text}]}>
            We love hearing from our customers! Feel free to reach out for questions, feedback,
            or just to say hello.
          </Text>

          <View style={styles.infoBox}>
             <Pressable onPress={handleMap}>
                  <Text style={[styles.infoText,{color:theme.text}]}><Entypo name="address" size={24} color="orange" /> {shopAddress}</Text>
             </Pressable>
            <Pressable onPress={handleCall}>
                <Text style={[styles.infoText,{color:theme.text}]}><Foundation name="telephone" size={24} color="orange" /> +36 30 555 1234</Text>
            </Pressable>
               <Pressable onPress={handleEmail}>
                   <Text style={[styles.infoText,{color:theme.text}]}><Entypo name="email" size={24} color="orange" /> {emailContact}</Text>
               </Pressable>
          </View>

          <Pressable
            style={({ pressed }) => [
              styles.button,{backgroundColor:theme.btnBackground},
              pressed && { opacity: 0.8, transform: [{ scale: 0.98 }] },
            ]}
            onPress={() => Alert.alert('Message', 'Thanks for reaching out! ☕')}
          >
            <Text style={[styles.buttonText,{color:theme.text}]}>Send Message</Text>
          </Pressable>
          </View>
    </Container>
  )
}

const styles=StyleSheet.create({
    container:{   
        flex:1,
       
    },
    image: {
       width:'100%',
        height:200,
        marginBottom:10
    },
    text: {
      fontSize: 16,
      textAlign: 'center',
      marginVertical:10
    },
    infoBox: {
      marginBottom: 30,
      alignItems: 'center',
    },
    infoText: {
      fontSize: 16,
      marginVertical: 4,
    },
    button: {
      paddingVertical: 12,
      paddingHorizontal: 30,
      borderRadius: 25,
      marginHorizontal:10
    },
    buttonText: {
      fontSize: 18,
      fontWeight: '600',
      textAlign:'center'    },

})