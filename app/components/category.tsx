import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'

interface CategoryProps {
  item: string;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
}

const Category: React.FC<CategoryProps> = ({ item, selectedCategory, setSelectedCategory }) => {
  return (
    <TouchableOpacity onPress={()=> setSelectedCategory(item)}>
      <Text style={[styles.trending,selectedCategory === item && {
        color : 'white',
        backgroundColor : "#E96E6E"
      }]}>{item}</Text>
    </TouchableOpacity>
  )
}

export default Category

const styles = StyleSheet.create({
    trending : {
        fontSize : 16,
        fontWeight : '600',
        color : "#938F8F",
        backgroundColor : "#DFDCDC",
       
        textAlign : 'center',
        marginHorizontal : 10,
        borderRadius : 16,
        paddingHorizontal : 20,
        paddingVertical : 10
    }
})