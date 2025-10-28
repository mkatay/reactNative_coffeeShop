import { View, Text, ScrollView, StyleSheet, Platform, useColorScheme, FlatList } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import {Colors} from '../constants/theme'
import { coffees } from '../constants/coffees'
import { Image } from 'expo-image'
const blurhash =
  '|rF?hV%2WCj[ayj[a|j[az_NaeWBj@ayfRayfQfQM{M|azj[azf6fQfQfQIpWXofj[ayj[j[fQayWCoeoeaya}j[ayfQa{oLj?j[WVj[ayayj[fQoff7azayj[ayj[j[ayofayayayj[fQj[ayayj[ayfjj[j[ayjuayj[';


export default function Menu() {
    const colorScheme = useColorScheme();
    const theme=colorScheme=='dark'? Colors.dark : Colors.light

    const Container=Platform.OS=='web' ? ScrollView : SafeAreaView  
    const separator=<View style={[styles.separator,{backgroundColor:colorScheme=='dark'?'orange':'black'}]}/>  
    const footer=<Text style={{color:theme.text,marginHorizontal:'auto'}}>End of Menus</Text>   

  return (
    <Container style={[styles.container,{backgroundColor:theme.background}]}>
        <FlatList style={styles.flatlist}
            ItemSeparatorComponent={separator}
            ListFooterComponent={footer}
            data={coffees}
            renderItem={({item}) => 
                <View style={[styles.row,{borderColor:colorScheme=='dark'?'orange':'black'}]}>
                    <View style={styles.textRow}>
                        <Text style={[styles.itemTitle,{color:theme.text}]}>{item.name}</Text>
                        <Text style={[styles.itemText,{color:theme.text}]}>{item.description}</Text>
                    </View>
                    <Image source={item.image}  style={styles.image}
                            placeholder={{ blurhash }}
                            contentFit="cover"
                            transition={1000}/>
                </View>   
        }
      />
    </Container>
  )
}

const styles=StyleSheet.create({
    container:{   
        flex:1,
       
    },
    image: {
        width:100,
        height:100
    },
    flatlist:{

    },
    separator:{
        height:1,
        width:'50%',
        maxWidth:'300px',
        marginHorizontal:'auto',
        marginVertical:10         
    },
    textRow:{
        width:'65%',
        paddingVertical: 10,   // top + bottom
        paddingHorizontal: 5,  // left + right
        flexGrow:1,  
    },
    row:{
        flexDirection:'row',
        width:'100%',
        maxWidth:'600',
        height:100,
        marginBottom:10,
        borderStyle:'solid',
        borderWidth:1,
        borderRadius:20,
        overflow:'hidden',
        marginHorizontal:'auto'   
    },
    itemTitle:{
            fontSize:16,
            textDecorationLine:'underline'
        },  
    itemText:{
        fontSize:12
    } 

})