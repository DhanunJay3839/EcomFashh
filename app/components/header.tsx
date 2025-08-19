import { SafeAreaView, StyleSheet, Text, View ,Image} from 'react-native'
import React from 'react'
import { MaterialIcons } from '@expo/vector-icons';



const Header = () => {
  return (
  
    <View style={{flexDirection:'row',justifyContent:'space-between'}}>
       <MaterialIcons name="apps" size={40} color="pink" />
       <View style={{borderRadius:'50%',overflow:'hidden',height:40,width:40}}>
        <Image source={require('../../assets/images/doctorr10.jpg')} style={{borderRadius:15,height:'100%',width:'100%',resizeMode:'cover'}}/>

       </View>

     
    </View>
   
  )
}

export default Header
